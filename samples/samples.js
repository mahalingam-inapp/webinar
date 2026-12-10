const SETS = {
 "agree": {
  "name": "Requirements",
  "sub": "Requirements and UI mockups",
  "docs": [
   {
    "id": "brief",
    "nav": "Business requirements",
    "what": "Problem, objectives and scope",
    "title": "Service desk project: business requirements",
    "meta": "Business requirements document",
    "src": "Simplified sample, rewritten for this webinar.",
    "html": "<h2>Problem statement<\/h2><p>Service requests arrive by email. Someone reads each one, types it into a system and then looks up the customer, the equipment and who is available. Triage takes hours, and there is no record of why a technician was chosen.<\/p><h2>Business objectives<\/h2><ul class=\"\"><li>Reduce the time from email to dispatch decision.<\/li><li>Give a reason with every AI recommendation.<\/li><li>Require human approval for high-priority jobs.<\/li><li>Give managers live visibility of service levels.<\/li><\/ul><h2>Scope<\/h2><table><tr><th>In scope<\/th><th>Out of scope<\/th><\/tr><tr><td>Email intake<\/td><td>Phone and voice intake<\/td><\/tr><tr><td>Technician recommendation, with reasons<\/td><td>Live route optimisation<\/td><\/tr><tr><td>Dispatcher approval workflow<\/td><td>Integration with live business systems<\/td><\/tr><tr><td>Responsive web app for technicians<\/td><td>Native mobile app<\/td><\/tr><\/table>"
   },
   {
    "id": "screens",
    "nav": "UI mockups",
    "what": "Main screens that guide the build",
    "title": "UI mockups on sample data",
    "meta": "Dispatcher card, queue and service dashboard",
    "src": "Early screens on sample data. Some details are hidden.",
    "html": "<h3>Dispatcher card<\/h3><img src=\"early-card.jpg\" alt=\"Early dispatcher card with source email, extracted intake and recommended technician\"><h3>Queue<\/h3><img src=\"early-queue.jpg\" alt=\"Early queue screen with one ticket awaiting approval\"><h3>Service dashboard<\/h3><img src=\"early-dashboard.jpg\" alt=\"Early service dashboard with service level figures\">"
   },
   {
    "id": "summary",
    "nav": "Functional specification",
    "what": "Requirements for each user role",
    "title": "Service desk project: functional specification",
    "meta": "Functional requirements by user role",
    "src": "Simplified sample, rewritten for this webinar.",
    "html": "<h2>Dispatcher<\/h2><ul class=\"\"><li>View the source email next to the extracted fields.<\/li><li>View the recommended technician and the reasons.<\/li><li>Change the technician, with a mandatory reason.<\/li><li>Approve a job. Only the dispatcher role can do this.<\/li><\/ul><h2>Technician<\/h2><ul class=\"\"><li>View assigned jobs only.<\/li><li>View service history and diagnostic steps on a phone.<\/li><\/ul><h2>Service manager<\/h2><ul class=\"\"><li>View dashboards and reports on service levels.<\/li><li>View the audit log, with the user and time for each decision.<\/li><\/ul><h2>Non-functional requirements<\/h2><ul class=\"\"><li>Role-based access control<\/li><li>Audit logging<\/li><li>Responsive design<\/li><\/ul>"
   }
  ]
 },
 "design": {
  "name": "Architecture",
  "sub": "Architecture and design",
  "docs": [
   {
    "id": "overview",
    "nav": "Solution architecture",
    "what": "Process flow and environments",
    "title": "Service desk project: solution architecture",
    "meta": "Architecture overview",
    "src": "Simplified sample, rewritten for this webinar.",
    "html": "<h2>Process flow<\/h2><div class=\"flow\"><span class=\"\">Customer email<\/span><i>→<\/i><span class=\"\">Service application<\/span><i>→<\/i><span class=\"hi\">Dispatcher approval<\/span><i>→<\/i><span class=\"\">Technician app<\/span><i>→<\/i><span class=\"\">Dashboards<\/span><\/div><h2>Deployment environments<\/h2><table><tr><th>Component<\/th><th>Demo<\/th><th>Production<\/th><\/tr><tr><td>Database<\/td><td>Local instance<\/td><td>Managed service<\/td><\/tr><tr><td>File storage<\/td><td>Local instance<\/td><td>Managed service<\/td><\/tr><tr><td>Business systems<\/td><td>Mock integrations<\/td><td>Live integrations<\/td><\/tr><tr><td>Authentication<\/td><td>Demo accounts<\/td><td>Single sign-on<\/td><\/tr><\/table>"
   },
   {
    "id": "choices",
    "nav": "Design decisions",
    "what": "Decisions, rationale and risks",
    "title": "Service desk project: design decisions",
    "meta": "Key decisions and risks",
    "src": "Simplified sample, rewritten for this webinar.",
    "html": "<table><tr><th>Decision<\/th><th>Rationale<\/th><\/tr><tr><td>Human approval for high-priority jobs<\/td><td>Clear accountability<\/td><\/tr><tr><td>Minimal number of components<\/td><td>Simpler to operate and maintain<\/td><\/tr><tr><td>Real-time screen updates<\/td><td>Every user sees current data<\/td><\/tr><tr><td>Reasons shown with every recommendation<\/td><td>Users can question the AI<\/td><\/tr><\/table><h2>Risks and mitigation<\/h2><table><tr><th>Risk<\/th><th>Mitigation<\/th><\/tr><tr><td>AI service outage<\/td><td>Show the failure, and allow manual processing<\/td><\/tr><tr><td>Higher load than expected<\/td><td>Load testing before go-live<\/td><\/tr><\/table>"
   }
  ]
 },
 "build": {
  "name": "Development",
  "sub": "Working model",
  "docs": [
   {
    "id": "solution",
    "nav": "Working model",
    "what": "Ready to use and evaluate",
    "title": "Working model",
    "meta": "Click-through demos made from real screens, with some details hidden",
    "src": "",
    "html": "<div class=\"demos\"><button data-open=\"dispatch\"><img src=\"../demo/w2_card.jpg\" alt=\"\"><b>Dispatch a ticket<\/b><span>From the email to an approved dispatch<\/span><\/button><button data-open=\"clinics\"><img src=\"../demo/w7_coastal.jpg\" alt=\"\"><b>Healthcare version<\/b><span>The same framework, set up for clinics<\/span><\/button><button data-open=\"phone\" class=\"ph\"><img src=\"../demo/p1_jobs.jpg\" alt=\"\"><b>Technician’s phone<\/b><span>The job, the steps and the close-out<\/span><\/button><\/div>"
   }
  ]
 },
 "prove": {
  "name": "Testing",
  "sub": "Testing and handover",
  "docs": [
   {
    "id": "review",
    "nav": "Requirements review",
    "what": "Does it meet the requirements?",
    "title": "Service desk project: requirements review",
    "meta": "Review of an early build",
    "src": "Simplified sample, rewritten for this webinar. Development continued after this review.",
    "html": "<p class=\"lead\">Result: suitable for demonstration, and not ready for production.<\/p><h2>Review scope<\/h2><ul class=\"\"><li>Dispatcher: queue, job details and approval<\/li><li>Technician: job list and job details on a phone<\/li><li>Service manager: dashboards, reports and audit log<\/li><\/ul><h2>What the review reports<\/h2><table><tr><th>Status<\/th><th>Meaning<\/th><\/tr><tr><td>Implemented<\/td><td>Meets the requirement<\/td><\/tr><tr><td>Partially implemented<\/td><td>Needs further development<\/td><\/tr><tr><td>Not implemented<\/td><td>Goes into the backlog<\/td><\/tr><\/table>"
   },
   {
    "id": "tests",
    "nav": "Test report",
    "what": "Does it work as expected?",
    "title": "Service desk project: test report",
    "meta": "Automated backend tests on the demo build",
    "src": "Results from the demo build, grouped by area.",
    "html": "<div class=\"big\"><b>97<\/b><span>tests passed, none failed<\/span><\/div><table><tr><th>Area<\/th><th>Tests<\/th><th>Result<\/th><\/tr><tr><td>Service requests, email intake and AI<\/td><td>24<\/td><td>Passed<\/td><\/tr><tr><td>SLA and analytics<\/td><td>7<\/td><td>Passed<\/td><\/tr><tr><td>CRM and integrations<\/td><td>18<\/td><td>Passed<\/td><\/tr><tr><td>Authentication and security<\/td><td>9<\/td><td>Passed<\/td><\/tr><tr><td>Workflow, platform and API<\/td><td>39<\/td><td>Passed<\/td><\/tr><tr><td>Database integration tests<\/td><td>7<\/td><td>Not run here<\/td><\/tr><\/table><h3>Example test cases<\/h3><ul class=\"\"><li>A job resolved before its deadline meets the SLA, and a late one breaches it.<\/li><li>A job with no measurable deadline is left out of the SLA percentage.<\/li><\/ul>"
   },
   {
    "id": "security",
    "nav": "Security review",
    "what": "What was tested for security?",
    "title": "Service desk project: security review",
    "meta": "Scope of the review of an early build",
    "src": "Scope only. Findings are left out of this sample on purpose.",
    "html": "<h2>In scope<\/h2><ul class=\"\"><li>Authentication and authorization<\/li><li>Secrets and configuration<\/li><li>Third-party dependency vulnerabilities<\/li><li>API and integration security<\/li><\/ul><h2>Required before production<\/h2><ul class=\"\"><li>Security testing of the final build<\/li><li>Testing in the target environment, with single sign-on<\/li><\/ul>"
   },
   {
    "id": "handover",
    "nav": "Handover document",
    "what": "Can another team maintain it?",
    "title": "Service desk project: handover document",
    "meta": "For the development and support teams",
    "src": "Simplified sample, rewritten for this webinar.",
    "html": "<h2>Delivered<\/h2><ul class=\"\"><li>Working model, from email intake to dispatcher approval, with a phone view for technicians<\/li><li>Dashboards, reports and an audit log<\/li><li>Source code and documentation<\/li><\/ul><h2>Outstanding work<\/h2><ul class=\"\"><li>System integration and single sign-on<\/li><li>Remaining features<\/li><li>Load and performance testing<\/li><li>Security testing of the final build<\/li><\/ul><h2>Open decisions<\/h2><ul class=\"\"><li>Product owner<\/li><li>Pilot team and rollout plan<\/li><\/ul>"
   }
  ]
 }
};
