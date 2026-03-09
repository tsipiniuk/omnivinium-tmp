class Role < ApplicationRecord
  acts_as_paranoid

  has_many :users
  has_many :permissions, dependent: :destroy
  has_many :privileges, through: :permissions

  scope :system, -> { where(is_system: true) }
  scope :custom,  -> { where(is_system: false) }

  validates :name, presence: true

  def can?(privilege_code)
    return true if is_full_access?

    @privilege_codes ||= permissions
      .joins(:privilege)
      .where(is_active: true, privileges: { is_active: true })
      .pluck("privileges.code")
      .to_set

    @privilege_codes.include?(privilege_code)
  end
end
