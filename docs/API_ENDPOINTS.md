# Royal Sidr Honey - API Endpoints

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://yourdomain.com/api`

## Authentication
- Admin routes require JWT token in Authorization header: `Bearer <token>`

---

## Public API Endpoints

### Products
- `GET /products` - Get all active products
- `GET /products/featured` - Get featured products
- `GET /products/:slug` - Get product by slug

### Blog
- `GET /blog` - Get published blog posts
- `GET /blog/:slug` - Get blog post by slug

### Contact
- `POST /contact` - Submit contact form

### Export Inquiry
- `POST /export/inquiry` - Submit wholesale inquiry

### Orders
- `POST /orders` - Create new order (Pakistan)

---

## Admin API Endpoints

### Authentication
- `POST /admin/login` - Admin login
- `POST /admin/logout` - Admin logout
- `GET /admin/profile` - Get admin profile

### Products Management
- `GET /admin/products` - Get all products (including inactive)
- `POST /admin/products` - Create new product
- `GET /admin/products/:id` - Get product by ID
- `PUT /admin/products/:id` - Update product
- `DELETE /admin/products/:id` - Delete product
- `POST /admin/products/:id/images` - Upload product images

### Orders Management
- `GET /admin/orders` - Get all orders
- `GET /admin/orders/:id` - Get order by ID
- `PUT /admin/orders/:id` - Update order status
- `DELETE /admin/orders/:id` - Delete order

### Export Leads Management
- `GET /admin/export-leads` - Get all export leads
- `GET /admin/export-leads/:id` - Get export lead by ID
- `PUT /admin/export-leads/:id` - Update export lead
- `DELETE /admin/export-leads/:id` - Delete export lead

### Blog Management
- `GET /admin/blog` - Get all blog posts
- `POST /admin/blog` - Create new blog post
- `GET /admin/blog/:id` - Get blog post by ID
- `PUT /admin/blog/:id` - Update blog post
- `DELETE /admin/blog/:id` - Delete blog post

### User Management
- `GET /admin/users` - Get all admin users
- `POST /admin/users` - Create new admin user
- `PUT /admin/users/:id` - Update admin user
- `DELETE /admin/users/:id` - Delete admin user

### Contact Submissions
- `GET /admin/contacts` - Get all contact submissions
- `PUT /admin/contacts/:id` - Update contact status

### CMS Management
- `GET /admin/cms/:page` - Get page content sections
- `POST /admin/cms/:page` - Create new section
- `PUT /admin/cms/:page/:id` - Update section
- `DELETE /admin/cms/:page/:id` - Delete section
- `PUT /admin/cms/:page/reorder` - Reorder sections

### FAQs Management
- `GET /admin/faqs` - Get all FAQs
- `POST /admin/faqs` - Create new FAQ
- `PUT /admin/faqs/:id` - Update FAQ
- `DELETE /admin/faqs/:id` - Delete FAQ
- `PUT /admin/faqs/reorder` - Reorder FAQs

### Testimonials Management
- `GET /admin/testimonials` - Get all testimonials
- `POST /admin/testimonials` - Create new testimonial
- `PUT /admin/testimonials/:id` - Update testimonial
- `DELETE /admin/testimonials/:id` - Delete testimonial

### File Upload
- `POST /admin/upload` - Upload files (images, documents)

### Analytics
- `GET /admin/analytics/dashboard` - Get dashboard statistics
- `GET /admin/analytics/orders` - Get order analytics
- `GET /admin/analytics/leads` - Get export lead analytics

---

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

### Pagination Response
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

---

## Request/Response Examples

### Create Product
```bash
POST /admin/products
Content-Type: application/json
Authorization: Bearer <token>

{
  "title": "Premium Sidr Honey 500g",
  "description": "Pure Sidr honey from Yemen...",
  "price": 2500,
  "compare_price": 3000,
  "sku": "RSH-500G",
  "stock_quantity": 50,
  "weight": "500g",
  "images": ["image1.jpg", "image2.jpg"],
  "is_featured": true,
  "meta_title": "Premium Sidr Honey 500g - Royal Sidr",
  "meta_description": "Buy pure Sidr honey..."
}
```

### Create Order
```bash
POST /orders
Content-Type: application/json

{
  "customer_name": "Ahmed Ali",
  "customer_email": "ahmed@example.com",
  "customer_phone": "+923001234567",
  "shipping_address": "House 123, Street 45, Sector G-9",
  "city": "Islamabad",
  "postal_code": "44000",
  "items": [
    {
      "product_id": 1,
      "quantity": 2,
      "price": 2500
    }
  ],
  "payment_method": "cod",
  "notes": "Please call before delivery"
}
```

### Submit Export Inquiry
```bash
POST /export/inquiry
Content-Type: application/json

{
  "company_name": "ABC Trading Co.",
  "contact_person": "John Smith",
  "email": "john@abctrading.com",
  "phone": "+1234567890",
  "country": "United States",
  "quantity_required": "1000kg per month",
  "message": "We are interested in bulk purchasing..."
}
```

---

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

---

## Rate Limiting

- Public API: 100 requests per minute per IP
- Admin API: 1000 requests per minute per user
- File uploads: 10 requests per minute per user

---

## File Upload Specifications

### Supported Formats
- Images: JPG, PNG, WebP (max 5MB each)
- Documents: PDF (max 10MB)

### Image Processing
- Automatic resizing and optimization
- Multiple sizes generated (thumbnail, medium, large)
- WebP conversion for better performance

