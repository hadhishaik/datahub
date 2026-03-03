provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "dashboard_bucket" {
  bucket = "dashboard-platform-bucket"
  acl    = "private"

  versioning {
    enabled = true
  }

  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_dynamodb_table" "users_table" {
  name         = "Users"
  billing_mode = "PAY_PER_REQUEST"

  attribute {
    name = "userId"
    type = "S"
  }

  hash_key = "userId"
}

resource "aws_lambda_function" "api_lambda" {
  function_name = "dashboardApiFunction"
  handler       = "index.handler"
  runtime       = "nodejs14.x"
  role          = aws_iam_role.lambda_exec.arn
  source_code_hash = filebase64sha256("path/to/your/lambda.zip")

  environment {
    TABLE_NAME = aws_dynamodb_table.users_table.name
  }
}

resource "aws_iam_role" "lambda_exec" {
  name = "lambda_exec_role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
        Effect = "Allow"
        Sid    = ""
      },
    ]
  })
}

resource "aws_api_gateway_rest_api" "dashboard_api" {
  name        = "DashboardAPI"
  description = "API for the Dashboard Platform"
}

resource "aws_api_gateway_resource" "users" {
  rest_api_id = aws_api_gateway_rest_api.dashboard_api.id
  parent_id   = aws_api_gateway_rest_api.dashboard_api.root_resource_id
  path_part   = "users"
}

resource "aws_api_gateway_method" "get_users" {
  rest_api_id   = aws_api_gateway_rest_api.dashboard_api.id
  resource_id   = aws_api_gateway_resource.users.id
  http_method   = "GET"
  authorization = "NONE"
}

resource "aws_api_gateway_integration" "get_users_integration" {
  rest_api_id             = aws_api_gateway_rest_api.dashboard_api.id
  resource_id             = aws_api_gateway_resource.users.id
  http_method             = aws_api_gateway_method.get_users.http_method
  integration_http_method = "POST"
  type                    = "AWS_PROXY"
  uri                     = aws_lambda_function.api_lambda.invoke_arn
}

output "s3_bucket_name" {
  value = aws_s3_bucket.dashboard_bucket.bucket
}

output "dynamodb_table_name" {
  value = aws_dynamodb_table.users_table.name
}

output "api_gateway_url" {
  value = "${aws_api_gateway_rest_api.dashboard_api.execution_arn}/users"
}