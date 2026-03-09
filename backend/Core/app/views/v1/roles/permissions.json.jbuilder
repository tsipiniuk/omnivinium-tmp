json.data do
  json.granted_codes @granted_codes
  json.privileges @privileges do |priv|
    json.id   priv.uuid
    json.code priv.code
    json.name priv.name
  end
end
