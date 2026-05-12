# 📡 API Documentation

REST API specification for the Shifaa backend (NestJS + PostgreSQL).

> **Status**: API design phase. Backend implementation is in progress.

**Base URL**: `https://api.shifaa.app/v1`

---

## Authentication

All endpoints (except login/register) require a Bearer token:

```
Authorization: Bearer <jwt_token>
```

---

## Endpoints

### 🔐 Auth

#### POST `/auth/register`
Register a new patient account.

```json
// Request
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "أحمد",
  "lastName": "الرشيدي",
  "phone": "+96591234567",
  "dateOfBirth": "1990-05-15",
  "gender": "male"
}

// Response 201
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "أحمد",
    "lastName": "الرشيدي",
    "role": "patient"
  },
  "accessToken": "eyJhbGciOi...",
  "refreshToken": "eyJhbGciOi..."
}
```

#### POST `/auth/login`
```json
// Request
{ "email": "user@example.com", "password": "SecurePass123!" }

// Response 200
{ "accessToken": "eyJ...", "refreshToken": "eyJ...", "user": { ... } }

// Error 401
{ "statusCode": 401, "message": "بريد إلكتروني أو كلمة مرور غير صحيحة" }

// Error 429 (locked)
{ "statusCode": 429, "message": "الحساب مقفل. حاول بعد 15 دقيقة", "lockedUntil": "2026-05-12T15:30:00Z" }
```

#### POST `/auth/refresh`
```json
// Request
{ "refreshToken": "eyJ..." }

// Response 200
{ "accessToken": "new_eyJ...", "refreshToken": "new_eyJ..." }
```

#### POST `/auth/logout`
```
Authorization: Bearer <token>
// Response 204 (No Content)
```

---

### 👤 Users

#### GET `/users/me`
Get current user profile.

```json
// Response 200
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "أحمد",
  "lastName": "الرشيدي",
  "phone": "+96591234567",
  "dateOfBirth": "1990-05-15",
  "gender": "male",
  "bloodType": "A+",
  "allergies": ["Penicillin", "Pollen"],
  "emergencyContact": {
    "name": "سارة",
    "phone": "+96598765432",
    "relation": "spouse"
  },
  "avatar": "https://storage.shifaa.app/avatars/uuid.jpg",
  "createdAt": "2026-01-10T00:00:00Z"
}
```

#### PATCH `/users/me`
Update current user profile.

```json
// Request
{
  "firstName": "أحمد",
  "phone": "+96591234567",
  "bloodType": "O+",
  "allergies": ["Penicillin"]
}

// Response 200
{ ... updated user object ... }
```

---

### 👨‍⚕️ Doctors

#### GET `/doctors`
List doctors with filters.

```
GET /doctors?specialty=cardiology&available_today=true&sort=rating&page=1&limit=20
```

```json
// Response 200
{
  "data": [
    {
      "id": "d1",
      "firstName": "Khalid",
      "lastName": "Al-Rashidi",
      "specialization": "Cardiology",
      "rating": 4.9,
      "reviewCount": 312,
      "consultationFee": 25,
      "isAvailableToday": true,
      "avatar": "https://...",
      "clinicName": "Al-Rashidi Heart Center",
      "yearsOfExperience": 15
    }
  ],
  "meta": { "page": 1, "limit": 20, "total": 24 }
}
```

#### GET `/doctors/:id`
Full doctor profile.

```json
// Response 200
{
  "id": "d1",
  "firstName": "Khalid",
  "lastName": "Al-Rashidi",
  "specialization": "Cardiology",
  "rating": 4.9,
  "reviewCount": 312,
  "consultationFee": 25,
  "bio": "Board-certified cardiologist...",
  "education": [...],
  "certifications": [...],
  "languages": ["Arabic", "English"],
  "workingHours": [...],
  "clinicAddress": "Block 5, Salmiya...",
  "isVerified": true,
  "nextAvailable": "2026-05-07"
}
```

#### GET `/doctors/:id/slots?date=2026-05-12`
Available appointment slots for a specific date.

```json
// Response 200
{
  "date": "2026-05-12",
  "slots": [
    { "time": "09:00", "available": true },
    { "time": "09:30", "available": false },
    { "time": "10:00", "available": true }
  ]
}
```

---

### 📅 Appointments

#### POST `/appointments`
Book a new appointment.

```json
// Request
{
  "doctorId": "d1",
  "date": "2026-05-12",
  "time": "10:00",
  "type": "in-person",
  "reason": "Chest pain follow-up",
  "symptoms": "Occasional tightness during exercise"
}

// Response 201
{
  "id": "a1",
  "status": "pending",
  "doctor": { ... },
  "date": "2026-05-12",
  "time": "10:00",
  "type": "in-person",
  "fee": 25,
  "createdAt": "2026-05-11T14:30:00Z"
}
```

#### GET `/appointments`
List user's appointments.

```
GET /appointments?status=confirmed&sort=date&direction=asc
```

#### PATCH `/appointments/:id`
Update appointment (reschedule/cancel).

```json
// Request
{ "status": "cancelled" }
// or
{ "date": "2026-05-15", "time": "14:00" }
```

---

### 📋 Medical Records

#### GET `/medical-records`
```json
// Response 200
{
  "data": [
    {
      "id": "mr1",
      "title": "Complete Blood Count",
      "type": "lab_result",
      "date": "2026-04-28",
      "doctorName": "Dr. Fatima Al-Sabah",
      "notes": "All values within normal range."
    }
  ]
}
```

#### POST `/medical-records`
Upload new medical record.

```
Content-Type: multipart/form-data

title: "Blood Test Results"
type: "lab_result"
doctorName: "Dr. Fatima"
notes: "Annual checkup"
file: [binary file]
```

---

### 🤖 AI Chat

#### POST `/chat/message`
Send a message to Dr. Shifaa AI.

```json
// Request
{
  "message": "عندي صداع شديد من أمس",
  "sessionId": "session_uuid"
}

// Response 200
{
  "response": "أهلاً بك! دعني أساعدك...",
  "isEmergency": false,
  "triage": {
    "level": "routine",
    "labelAr": "موعد روتيني"
  },
  "quickReplies": [
    { "id": "yes", "label": "نعم", "value": "نعم" }
  ],
  "actions": [
    { "id": "book", "label": "احجز موعد", "action": "book_appointment" }
  ],
  "sessionId": "session_uuid"
}
```

---

### 💳 Payments

#### POST `/payments/subscribe`
```json
// Request
{ "planId": "premium_monthly", "paymentMethodId": "pm_..." }

// Response 200
{ "subscriptionId": "sub_...", "status": "active", "expiresAt": "2026-06-12" }
```

---

## Error Codes

| Code | Meaning |
|:----:|---------|
| 400 | Bad Request — Invalid input |
| 401 | Unauthorized — Missing or invalid token |
| 403 | Forbidden — Insufficient permissions |
| 404 | Not Found — Resource doesn't exist |
| 409 | Conflict — Duplicate resource |
| 422 | Unprocessable — Validation failed |
| 429 | Too Many Requests — Rate limited |
| 500 | Internal Server Error |

### Error Response Format

```json
{
  "statusCode": 400,
  "message": "رسالة الخطأ بالعربية",
  "error": "Bad Request",
  "details": [
    { "field": "email", "message": "البريد الإلكتروني مطلوب" }
  ]
}
```
