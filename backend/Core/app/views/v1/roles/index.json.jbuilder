json.data @roles do |role|
  json.id          role.uuid
  json.name        role.name
  json.description role.description
  json.is_full_access role.is_full_access
  json.is_system   role.is_system
  json.role_type   role.role_type
  json.users_count role.users.size
end
