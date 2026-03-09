class ApplicationController < ActionController::API
  include Pundit::Authorization
  include ApiException

  before_action :authenticate_user!

  rescue_from Pundit::NotAuthorizedError do
    render_error(code: "FORBIDDEN", message: I18n.t("errors.forbidden"), status: :forbidden)
  end

  private

  def render_error(code:, message:, status:, details: nil)
    payload = { error: { code: code, message: message } }
    payload[:error][:details] = details if details
    render json: payload, status: status
  end

  def render_validation_error(record)
    details = record.errors.map { |e| { field: e.attribute.to_s, message: e.message } }
    render_error(
      code: "VALIDATION_ERROR",
      message: record.errors.full_messages.first,
      status: :unprocessable_entity,
      details: details
    )
  end
end
