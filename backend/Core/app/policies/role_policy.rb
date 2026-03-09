class RolePolicy < ApplicationPolicy
  def index?   = can?("roles.view")
  def show?    = can?("roles.view")
  def create?  = can?("roles.create")
  def update?  = can?("roles.edit")
  def destroy? = can?("roles.delete")

  def permissions?        = show?
  def update_permissions? = update?

  class Scope < ApplicationPolicy::Scope
    def resolve = scope.all
  end
end
