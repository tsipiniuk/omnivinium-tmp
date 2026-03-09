class PrivilegePolicy < ApplicationPolicy
  def index? = can?("roles.view")
end
