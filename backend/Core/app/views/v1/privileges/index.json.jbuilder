json.data @privileges do |priv|
  json.id   priv.uuid
  json.code priv.code
  json.name priv.name
end
