export const heroPython = [
  "import json as _game_json, sys as _game_sys",
  "class Hero:",
  "    def __getattr__(self, name):",
  "        if name.startswith('_'): raise AttributeError(name)",
  "        if name in ('health', 'max_health', 'mana', 'position'):",
  "            value = _game_json.loads(_game_command(name, '[]', _game_sys._getframe(1).f_lineno))",
  "            return (value['x'], value['y']) if name == 'position' else value",
  "        def invoke(*args):",
  "            args = [value.get('id') if isinstance(value, dict) else value for value in args]",
  "            return _game_json.loads(_game_command(name, _game_json.dumps(args), _game_sys._getframe(1).f_lineno))",
  "        return invoke",
  "hero = Hero()",
].join("\n");