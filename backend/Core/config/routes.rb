Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      devise_for :users,
        controllers: { sessions: "v1/sessions" },
        path_names:  { sign_in: "sign_in", sign_out: "sign_out" }

      resources :users, param: :uuid

      resources :roles, param: :uuid do
        member do
          get  :permissions
          put  :permissions, action: :update_permissions
          post :duplicate
        end
      end

      resources :privileges, only: [:index]
    end
  end
end
