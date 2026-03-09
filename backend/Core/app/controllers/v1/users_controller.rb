module V1
  class UsersController < ApplicationController
    before_action :set_user, only: [:show, :update, :destroy]

    def index
      authorize User
      @users = User.includes(:role).order(:last_name, :first_name)
    end

    def show
      authorize @user
    end

    def create
      @user = User.new(user_params)
      authorize @user
      if @user.save
        render :show, status: :created
      else
        render_validation_error(@user)
      end
    end

    def update
      authorize @user
      if @user.update(user_params)
        render :show
      else
        render_validation_error(@user)
      end
    end

    def destroy
      authorize @user
      @user.destroy!
      head :no_content
    end

    private

    def set_user
      @user = User.find_by!(uuid: params[:uuid])
    end

    def user_params
      params.require(:user).permit(
        :first_name, :last_name, :middle_name,
        :email, :password, :locale, :role_id
      )
    end
  end
end
