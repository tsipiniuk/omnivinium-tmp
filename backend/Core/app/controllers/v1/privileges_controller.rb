module V1
  class PrivilegesController < ApplicationController
    def index
      authorize Privilege
      @privileges = Privilege.active.ordered
    end
  end
end
