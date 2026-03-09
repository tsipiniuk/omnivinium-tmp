class UserPolicy < ApplicationPolicy
  def index?   = can?("users.view")
  def show?    = can?("users.view")
  def create?  = can?("users.create")
  def update?  = can?("users.edit")
  def destroy? = can?("users.delete")

  class Scope < ApplicationPolicy::Scope
    def resolve = scope.all
  end
end
