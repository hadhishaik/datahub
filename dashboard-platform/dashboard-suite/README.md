# Dashboard Suite

## Overview
The Dashboard Suite is a comprehensive web application designed to provide different user roles with tailored dashboards. It includes an Admin Dashboard, User Dashboard, and Nominee Dashboard, each equipped with features for monitoring, user management, emergency requests, file management, and security.

## Features

### Admin Dashboard
- **Overview of System Metrics**: Displays key performance indicators and alerts.
- **User Management**: Allows admins to manage user accounts, including freezing and unfreezing accounts.
- **Monitoring**: Provides insights into system activity and alerts.
- **Emergency Requests**: View and manage emergency requests submitted by nominees.
- **File Management**: Oversee file uploads and associated metadata.
- **Security**: Displays security logs and suspicious activity.

### User Dashboard
- **Account Overview**: Provides users with an overview of their account and activity.
- **Profile Management**: Users can manage their personal information and account settings.
- **Emergency Requests**: Submit and track emergency requests.
- **File Management**: Manage uploaded files.

### Nominee Dashboard
- **Pending Files and Requests Overview**: Provides nominees with an overview of their pending files and requests.
- **Nomination Profile**: View details and status of nominations.
- **Emergency Requests**: Submit and track emergency requests.
- **File Access**: Access files released to nominees.

## UI/UX Suggestions
- **Responsive Design**: Ensure the application is mobile-friendly and adapts to various screen sizes.
- **Intuitive Navigation**: Use a sidebar for easy access to different sections of the dashboard.
- **Consistent Styling**: Maintain a consistent color scheme and typography throughout the application.
- **User Feedback**: Implement loading indicators and success/error messages to enhance user experience.

## Compliance Notes
- **GDPR Compliance**: Ensure that user data is handled according to GDPR guidelines. Refer to the `src/compliance/gdpr.md` for detailed guidelines.
- **HIPAA Compliance**: If applicable, ensure that the application adheres to HIPAA regulations. Refer to the `src/compliance/hipaa.md` for more information.
- **Audit Logs**: Maintain audit logs for all critical actions within the application. Refer to `src/compliance/audit-logs.md` for management practices.

## Getting Started
1. Clone the repository.
2. Install dependencies using `npm install`.
3. Start the application with `npm start`.
4. Access the application at `http://localhost:3000`.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.