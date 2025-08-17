class TestsController < ApplicationController
  def show
    render json: {title: "title", text: "text"}
  end
end
