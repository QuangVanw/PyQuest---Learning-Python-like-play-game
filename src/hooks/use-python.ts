import type {Scenario} from "../features/game/simulation/types";
import { useEffect, useRef, useState } from "react";
import type { Case, Result } from "../types/quest";

type Active = {worker: Worker; port: MessagePort; timer?: ReturnType<typeof setTimeout>};
function dispose(active: Active | null) {
  active?.worker.terminate();
  active?.port.close();
  clearTimeout(active?.timer);
}
const normalize = (value: string) => value.replace(/\r\n/g, "\n").replace(/\n$/, "");

export function usePython(onResult: (result: Result, graded: boolean) => void) {
  const active = useRef<Active | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "running">("idle");
  useEffect(() => () => {
    dispose(active.current);
    active.current = null;
  }, []);
  function stop() {
    dispose(active.current);
    active.current = null;
    setStatus("idle");
    onResult({output:"",error:"Đã dừng chương trình."},false);
  }
  function run(code: string, input: string, cases?: Case[], trace = false, scenarios?: Scenario[]) {
    if (active.current) return;
    const tests: NonNullable<Result["tests"]> = [];
    function complete(result: Result, graded: boolean) {
      setStatus("idle");
      onResult(result,graded);
    }
    function launch(index: number) {
      setStatus("loading");
      const test = cases?.[index];
      let worker: Worker;
      try {
        worker = new Worker(new URL("../workers/python.ts", import.meta.url));
      } catch {
        complete({output:"",error:"Không khởi động được trình chạy Python."},false);
        return;
      }
      const {port1,port2} = new MessageChannel();
      const current: Active = {worker,port:port1};
      active.current = current;

      function finished(result: Result, runtimeFailed = false) {
        if (active.current !== current) return;
        dispose(current);
        active.current = null;
        if (!test || runtimeFailed) {
          complete(result,false);
          return;
        }
        tests.push({...result,passed:!result.error && normalize(result.output) === test.expected.replace(/\r\n/g, "\n")});
        if (index + 1 < (cases?.length ?? 0)) launch(index+1);
        else complete({output:tests[0]?.output ?? "",tests},true);
      }

      current.timer = setTimeout(()=>finished({output:"",error:"Quá thời gian tải môi trường Python."},true),45000);
      port1.onmessage = ({data}:MessageEvent<Result | {ready:true}>) => {
        if (active.current !== current) return;
        if ("ready" in data) {
          clearTimeout(current.timer);
          setStatus("running");
          current.timer = setTimeout(()=>finished({output:"",error:"Chương trình chạy quá 5 giây. Hãy kiểm tra điều kiện dừng của vòng lặp."}),5000);
        } else finished(data,data.runtimeFailed);
      };
      worker.onerror = ()=>finished({output:"",error:"Không khởi động được trình chạy Python."},true);
      worker.postMessage({code,input:test ? (test.input ?? "") : input,trace,scenarios},[port2]);
    }
    launch(0);
  }
  return {run, stop, status};
}
export function explainError(error: string) {
  const explanations = {
    IndentationError:"Kiểm tra mức thụt lề của các dòng trong cùng một khối.",
    SyntaxError:"Kiểm tra dấu ngoặc, dấu nháy và dấu hai chấm.",
    NameError:"Một tên chưa được định nghĩa hoặc bị viết sai.",
    ValueError:"Giá trị đầu vào không hợp lệ cho phép chuyển đổi.",
    TypeError:"Kiểm tra kiểu dữ liệu đang truyền hoặc kết hợp.",
    EOFError:"Thêm dữ liệu vào ô đầu vào trước khi gọi input().",
    ZeroDivisionError:"Mẫu số phải khác 0.",
    IndexError:"Chỉ số nằm ngoài phạm vi của dãy.",
    AttributeError:"Kiểm tra kiểu của đối tượng và tên thuộc tính hoặc phương thức.",
    RecursionError:"Kiểm tra trường hợp dừng và đối số có tiến về trường hợp đó sau mỗi lần gọi không.",
    ModuleNotFoundError:"Kiểm tra tên module và môi trường đang chạy. Một số gói cần chạy trên máy.",
    ImportError:"Kiểm tra tên được nhập có tồn tại trong module đã chọn không.",
    FileNotFoundError:"Kiểm tra thư mục làm việc, đường dẫn và tên tệp. PyQuest dùng hệ tệp riêng của worker.",
    KeyError:"Khóa này chưa có trong từ điển.",
  };
  return Object.entries(explanations).find(([name]) => error.includes(name + ":"))?.[1];
}