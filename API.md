# API Documentation

## Base URL
```
http://localhost:8000
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "full_name": "Full Name" // optional
}
```

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "is_verified": false,
  "role": "user",
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### POST /auth/login
Login user and get access token.

**Request Body:**
```
username: user@example.com
password: password123
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer"
}
```

#### GET /auth/me
Get current user information.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "is_verified": false,
  "role": "user",
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### POST /auth/forgot-password
Send password reset email.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

#### POST /auth/reset-password
Reset password with token.

**Request Body:**
```json
{
  "token": "reset-token",
  "new_password": "newpassword123"
}
```

### OAuth

#### POST /oauth/google
Login with Google OAuth.

**Request Body:**
```json
{
  "access_token": "google-access-token"
}
```

#### POST /oauth/github
Login with GitHub OAuth.

**Request Body:**
```json
{
  "access_token": "github-access-token"
}
```

### Teams

#### POST /teams/
Create a new team.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Team Name",
  "description": "Team description" // optional
}
```

#### GET /teams/
Get user's teams.

**Headers:**
```
Authorization: Bearer <token>
```

#### GET /teams/{team_id}
Get team by ID.

**Headers:**
```
Authorization: Bearer <token>
```

#### POST /teams/{team_id}/members
Add member to team.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "user_id": 2,
  "role": "member" // "owner", "admin", "member"
}
```

#### GET /teams/{team_id}/members
Get team members.

**Headers:**
```
Authorization: Bearer <token>
```

### Billing

#### POST /billing/checkout
Create Stripe checkout session.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "price_id": "price_1234567890"
}
```

**Response:**
```json
{
  "checkout_url": "https://checkout.stripe.com/pay/cs_..."
}
```

#### POST /billing/webhook
Stripe webhook endpoint (handles subscription events).

#### GET /billing/subscriptions
Get user's subscriptions.

**Headers:**
```
Authorization: Bearer <token>
```

#### POST /billing/cancel-subscription/{subscription_id}
Cancel subscription.

**Headers:**
```
Authorization: Bearer <token>
```

### Admin

#### GET /admin/stats
Get admin dashboard statistics.

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "users": {
    "total": 100,
    "active": 95,
    "verified": 90
  },
  "subscriptions": {
    "total": 50,
    "active": 45,
    "trialing": 5
  },
  "revenue": {
    "mrr": 1500.00
  }
}
```

#### GET /admin/users
Get all users (admin only).

**Headers:**
```
Authorization: Bearer <admin-token>
```

#### GET /admin/subscriptions
Get all subscriptions (admin only).

**Headers:**
```
Authorization: Bearer <admin-token>
```

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "detail": "Error message"
}
```

### 401 Unauthorized
```json
{
  "detail": "Could not validate credentials"
}
```

### 403 Forbidden
```json
{
  "detail": "Not enough permissions"
}
```

### 404 Not Found
```json
{
  "detail": "Resource not found"
}
```

### 422 Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "email"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

## Rate Limiting

API endpoints are rate limited to prevent abuse. Default limits:
- Authentication endpoints: 5 requests per minute
- Other endpoints: 100 requests per minute

## Webhooks

The application supports Stripe webhooks for handling subscription events:
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`

Webhook endpoint: `POST /billing/webhook`
