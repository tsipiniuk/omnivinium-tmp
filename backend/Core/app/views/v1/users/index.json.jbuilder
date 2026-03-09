json.data @users do |user|
  json.id         user.uuid
  json.email      user.email
  json.first_name user.first_name
  json.last_name  user.last_name
  json.middle_name user.middle_name
  json.locale     user.locale
  json.created_at user.created_at
  json.role do
    if user.role
      json.id           user.role.uuid
      json.name         user.role.name
      json.role_type    user.role.role_type
      json.is_full_access user.role.is_full_access
    else
      json.null!
    end
  end
end
