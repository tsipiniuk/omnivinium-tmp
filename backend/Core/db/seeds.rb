# Privileges dictionary — all system permission codes
privileges = [
  [20,  "assets.view",         "View Assets"],
  [21,  "assets.create",       "Create Assets"],
  [22,  "assets.edit",         "Edit Assets"],
  [23,  "assets.delete",       "Delete Assets"],
  [30,  "asset_types.view",    "View Asset Types"],
  [31,  "asset_types.create",  "Create Asset Types"],
  [32,  "asset_types.edit",    "Edit Asset Types"],
  [33,  "asset_types.delete",  "Delete Asset Types"],
  [40,  "employees.view",      "View Employees"],
  [41,  "employees.create",    "Create Employees"],
  [42,  "employees.edit",      "Edit Employees"],
  [43,  "employees.delete",    "Delete Employees"],
  [50,  "storages.view",       "View Storages"],
  [51,  "storages.create",     "Create Storages"],
  [52,  "storages.edit",       "Edit Storages"],
  [53,  "storages.delete",     "Delete Storages"],
  [60,  "transfers.view",      "View Transfers"],
  [61,  "transfers.create",    "Create Transfers"],
  [70,  "audits.view",         "View Audits"],
  [71,  "audits.create",       "Create Audits"],
  [72,  "audits.edit",         "Edit Audits"],
  [73,  "audits.delete",       "Delete Audits"],
  [80,  "dictionaries.view",   "View Dictionaries"],
  [81,  "dictionaries.create", "Create Dictionaries"],
  [82,  "dictionaries.edit",   "Edit Dictionaries"],
  [83,  "dictionaries.delete", "Delete Dictionaries"],
  [90,  "reports.view",        "View Reports"],
  [110, "users.view",          "View Users"],
  [111, "users.create",        "Create Users"],
  [112, "users.edit",          "Edit Users"],
  [113, "users.delete",        "Delete Users"],
  [120, "roles.view",          "View Roles"],
  [121, "roles.create",        "Create Roles"],
  [122, "roles.edit",          "Edit Roles"],
  [123, "roles.delete",        "Delete Roles"],
  [130, "settings.view",       "View Settings"],
  [131, "settings.edit",       "Edit Settings"],
  [140, "billing.view",        "View Billing"]
]

privileges.each do |position, code, name|
  Privilege.find_or_create_by!(code: code) do |p|
    p.name      = name
    p.position  = position
    p.is_active = true
  end
end

puts "Seeded #{Privilege.count} privileges"

# System administrator role with full access
Role.find_or_create_by!(name: "Administrator", is_system: true) do |r|
  r.description    = "Full access to all features"
  r.role_type      = "ADMINISTRATOR"
  r.is_full_access = true
end

puts "Seeded system roles"
