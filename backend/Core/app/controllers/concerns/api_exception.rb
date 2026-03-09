module ApiException
  extend ActiveSupport::Concern

  included do
    rescue_from ActiveRecord::RecordNotFound do |e|
      render json: { error: { code: "NOT_FOUND", message: e.message } }, status: :not_found
    end

    rescue_from ActiveRecord::RecordInvalid do |e|
      render_validation_error(e.record)
    end
  end
end
