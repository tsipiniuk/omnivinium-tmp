module V1
  class RolesController < ApplicationController
    before_action :set_role, only: [:show, :update, :destroy, :permissions, :update_permissions, :duplicate]

    def index
      authorize Role
      @roles = Role.includes(:permissions, :users)
    end

    def show
      authorize @role
    end

    def create
      @role = Role.new(role_params)
      @role.is_system = false
      authorize @role
      if @role.save
        render :show, status: :created
      else
        render_validation_error(@role)
      end
    end

    def update
      authorize @role
      if @role.is_system?
        return render_error(
          code: "FORBIDDEN",
          message: I18n.t("roles.cannot_edit_system_role"),
          status: :forbidden
        )
      end
      if @role.update(role_params)
        render :show
      else
        render_validation_error(@role)
      end
    end

    def destroy
      authorize @role
      if @role.is_system?
        return render_error(
          code: "FORBIDDEN",
          message: I18n.t("roles.cannot_delete_system_role"),
          status: :forbidden
        )
      end

      ActiveRecord::Base.transaction do
        if @role.users.exists?
          replacement_uuid = params[:replacement_role_id].presence
          if replacement_uuid.blank?
            return render_error(
              code: "VALIDATION_ERROR",
              message: I18n.t("roles.replacement_role_required"),
              status: :unprocessable_entity
            )
          end
          replacement = Role.find_by!(uuid: replacement_uuid)
          User.where(role_id: @role.id).update_all(role_id: replacement.id)
        end
        @role.destroy!
      end

      head :no_content
    end

    def duplicate
      authorize Role, :create?
      ActiveRecord::Base.transaction do
        new_role = Role.create!(
          name: I18n.t("roles.copy_of", name: @role.name),
          description: @role.description,
          role_type: @role.role_type,
          is_system: false,
          is_full_access: @role.is_full_access
        )
        @role.permissions.active.includes(:privilege).each do |perm|
          new_role.permissions.create!(privilege: perm.privilege, is_active: true)
        end
        @role = new_role
      end
      render :show, status: :created
    end

    def permissions
      authorize @role, :permissions?
      @privileges    = Privilege.active.ordered
      @granted_codes = @role.permissions.active.joins(:privilege).pluck("privileges.code")
    end

    def update_permissions
      authorize @role, :update_permissions?
      if @role.is_system?
        return render_error(
          code: "FORBIDDEN",
          message: I18n.t("roles.cannot_edit_system_role"),
          status: :forbidden
        )
      end

      granted_codes = Array(params[:privilege_codes])
      privileges    = Privilege.where(code: granted_codes)

      ActiveRecord::Base.transaction do
        @role.permissions.destroy_all
        privileges.each do |privilege|
          @role.permissions.create!(privilege: privilege, is_active: true)
        end
      end

      head :ok
    end

    private

    def set_role
      @role = Role.find_by!(uuid: params[:uuid])
    end

    def role_params
      params.require(:role).permit(:name, :description, :is_full_access, :role_type)
    end
  end
end
