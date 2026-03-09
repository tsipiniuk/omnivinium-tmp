class User < ApplicationRecord
  devise :database_authenticatable,
         :recoverable, :rememberable, :validatable,
         :jwt_authenticatable, jwt_revocation_strategy: JwtDenylist

  belongs_to :role, optional: true

  validates :email, presence: true, uniqueness: true

  def granted_codes
    return [] if role.nil?
    return [] if role.is_full_access?

    role.permissions.active.joins(:privilege).pluck("privileges.code")
  end
end
