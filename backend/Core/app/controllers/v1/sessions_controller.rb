module V1
  class SessionsController < Devise::SessionsController
    respond_to :json

    private

    def respond_with(resource, _opts = {})
      render json: {
        token: request.env["warden-jwt_auth.token"],
        user: user_payload(resource)
      }, status: :ok
    end

    def respond_to_on_destroy
      head :no_content
    end

    def user_payload(user)
      {
        id: user.uuid,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        middle_name: user.middle_name,
        locale: user.locale,
        role: user.role ? {
          id: user.role.uuid,
          name: user.role.name,
          role_type: user.role.role_type,
          is_full_access: user.role.is_full_access
        } : nil,
        granted_codes: user.granted_codes
      }
    end
  end
end
