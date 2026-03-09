class Privilege < ApplicationRecord
  has_many :permissions, dependent: :destroy

  validates :code, presence: true, uniqueness: true
  validates :name, presence: true

  scope :active,  -> { where(is_active: true) }
  scope :ordered, -> { order(:position, :code) }
end
