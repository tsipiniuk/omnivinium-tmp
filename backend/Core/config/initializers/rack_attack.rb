class Rack::Attack
  ### Global throttle
  throttle(
    "global/all",
    limit: ENV.fetch("THROTTLE_GLOBAL_LIMIT", 1000).to_i,
    period: ENV.fetch("THROTTLE_GLOBAL_PERIOD", 60).to_i
  ) { |req| req.ip }

  ### Login throttle
  throttle(
    "login/ip",
    limit: ENV.fetch("THROTTLE_LOGIN_LIMIT", 10).to_i,
    period: ENV.fetch("THROTTLE_LOGIN_PERIOD", 60).to_i
  ) do |req|
    req.ip if req.path == "/api/v1/users/sign_in" && req.post?
  end

  ### Password reset throttle
  throttle(
    "password_reset/ip",
    limit: ENV.fetch("THROTTLE_PASSWORD_RESET_LIMIT", 5).to_i,
    period: ENV.fetch("THROTTLE_PASSWORD_RESET_PERIOD", 60).to_i
  ) do |req|
    req.ip if req.path == "/api/v1/users/password" && req.post?
  end

  ### Register throttle
  throttle(
    "register/ip",
    limit: ENV.fetch("THROTTLE_REGISTER_LIMIT", 5).to_i,
    period: ENV.fetch("THROTTLE_REGISTER_PERIOD", 60).to_i
  ) do |req|
    req.ip if req.path == "/api/v1/users" && req.post?
  end

  ### Return 429 JSON response on throttle
  self.throttled_responder = lambda do |_env|
    [
      429,
      { "Content-Type" => "application/json" },
      [{ error: { code: "RATE_LIMITED", message: "Too many requests. Please try again later." } }.to_json]
    ]
  end
end
