import React, {lazy, Suspense} from "react";
import { useRoutes } from "react-router-dom";
import ErrorFallback from "./pages/Error/ErrorFallback";
import Loader from "./components/Loader";
import { ErrorBoundary } from "react-error-boundary";

const ProtectedRoute = lazy(() => import("./components/ProtectedRoute"));
const LandingPage = lazy(() => import("./pages/LandingPage"));
const Login = lazy(() => import("./pages/Login"));
const ForgetPassword = lazy(() => import("./pages/ForgetPassword"));
const ChooseProfile = lazy(() => import("./pages/ChooseProfile"));
const SignUp = lazy(() => import("./pages/SignUp"));
const ProfileSetup_JS = lazy(() => import('./components/Job_Seeker/ProfileSetup_JS'));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Home_JS = lazy(() => import("./components/Job_Seeker/Home_JS"));
const Profile_JS = lazy(() => import("./components/Job_Seeker/Profile_JS"));
const EditProfile_JS = lazy(() => import("./components/Job_Seeker/EditProfile_JS"));
const ChangePassword = lazy(() => import("./pages/ChangePassword"));
const Jobs_JS = lazy(() => import("./components/Job_Seeker/Jobs_JS"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const ContactUs = lazy(() => import('./pages/ContactUs'));

const PricingPlan = lazy(() => import("./components/Employer/PricingPlan"));
const Home_Emp = lazy(() => import("./components/Employer/Home_Emp"));
const EmployerProfileSetup = lazy(() => import("./components/Employer/EmployerProfileSetup"));
const EmployerProfile = lazy(() => import('./components/Employer/EmployerProfile'));
const EditEmployerProfile = lazy(() => import("./components/Employer/EditEmployerProfile"));
const CreateJob = lazy(() => import("./components/Employer/CreateJob"));
const JobManagement = lazy(() => import("./components/Employer/JobManagement"));
const JobDetails = lazy(() => import("./components/Employer/JobDetails"));
const Edit_Job = lazy(() => import("./components/Employer/Edit_Job"));
const ApplicantProfile = lazy(() => import("./components/Employer/ApplicantProfile"));
const JobDetails_JS = lazy(() => import("./components/Job_Seeker/JobDetails_JS"));
const UploadResume_JS = lazy(() => import("./components/Job_Seeker/UploadResume_JS"));
const MyJobApplied_JS = lazy(() => import("./components/Job_Seeker/MyJobApplied_JS"));
const CreateResume_JS = lazy(() => import("./components/Job_Seeker/CreateResume_JS"));
const EditResume_JS = lazy(() => import("./components/Job_Seeker/EditResume_JS"));
const UpdateResume_JS = lazy(() => import("./components/Job_Seeker/UpdateResume_JS"));
const Myconnections = lazy(() => import("./components/Job_Seeker/MyConnections_JS"));
const ConnectionDetails = lazy(() => import("./components/Job_Seeker/ConnectionDetails"));
const CreateGroup = lazy(() => import("./pages/CreateGroup"));
const MyConnection_Emp = lazy(() => import("./components/Employer/MyConnection_Emp"));
const Chat_JS = lazy(() => import("./components/Job_Seeker/Chat_JS"));
const Search = lazy(() => import("./pages/Search"));
const Chat_Emp = lazy(() => import("./components/Employer/Chat_Emp"));
const ConnectionDetails_Emp = lazy(() => import("./components/Employer/ConnectionDetails_Emp"));
const Postdetail = lazy(() => import("./pages/Postdetail"));
const Job_Notifications = lazy(() => import("./components/Job_Seeker/Notifications"));
const Emp_Notifications = lazy(() => import("./components/Employer/Notifications"));
const Dashboard = lazy(() => import("./components/Employer/Dashboard"));
const StripePayment = lazy(() => import("./components/Employer/StripePayment"));
const JobPostStatus = lazy(() => import("./components/Employer/JobPostStatus"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function RoutesComponent() {

  const withSuspense = (Component) => (
    <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => {}}>
      <Suspense fallback={<Loader />}>
          <Component />
      </Suspense>
    </ErrorBoundary>
  );

  const routes = useRoutes([
    { path: "/", element: withSuspense(LandingPage) },
    { path: "/login", element: withSuspense(Login) },
    { path: "/forgotpassword", element: withSuspense(ForgetPassword) },
    { path: "/choose-profile", element: withSuspense(ChooseProfile) },
    { path: "/signup", element: withSuspense(SignUp) },
    { path: "/resetpassword", element: withSuspense(ResetPassword) },
    { path: "/terms-conditions", element: withSuspense(TermsConditions) },
    { path: "/privacy-policy", element: withSuspense(PrivacyPolicy) },
    { path: "/contact-us", element: withSuspense(ContactUs) },
    { path: "/change-password", element: withSuspense(() => <ProtectedRoute element={withSuspense(ChangePassword)} />) },
    { path: "/post-detail/:post_id?", element: withSuspense(() => <ProtectedRoute element={withSuspense(Postdetail)} />) },
    { path: "/search-page", element: withSuspense(() => <ProtectedRoute element={withSuspense(Search)} />) },
  
    ////// JOB SEEKER
    { path: "/jobseeker/profile-setup", element: withSuspense(() => <ProtectedRoute element={withSuspense(ProfileSetup_JS)} />) },
    { path: "/jobseeker/home", element: withSuspense(() => <ProtectedRoute element={withSuspense(Home_JS)} />) },
    { path: "/jobseeker/profile", element: withSuspense(() => <ProtectedRoute element={withSuspense(Profile_JS)} />) },
    { path: "/jobseeker/edit-profile", element: withSuspense(() => <ProtectedRoute element={withSuspense(EditProfile_JS)} />) },
    { path: "/jobseeker/jobs", element: withSuspense(() => <ProtectedRoute element={withSuspense(Jobs_JS)} />) },
    { path: "/jobseeker/myconnections", element: withSuspense(() => <ProtectedRoute element={withSuspense(Myconnections)} />) },
    { path: "/jobseeker/job-details", element: withSuspense(() => <ProtectedRoute element={withSuspense(JobDetails_JS)} />) },
    { path: "/jobseeker/upload-resume", element: withSuspense(() => <ProtectedRoute element={withSuspense(UploadResume_JS)} />) },
    { path: "/jobseeker/my-job-applied", element: withSuspense(() => <ProtectedRoute element={withSuspense(MyJobApplied_JS)} />) },
    { path: "/jobseeker/create-resume", element: withSuspense(() => <ProtectedRoute element={withSuspense(CreateResume_JS)} />) },
    { path: "/jobseeker/edit-resume", element: withSuspense(() => <ProtectedRoute element={withSuspense(EditResume_JS)} />) },
    { path: "/jobseeker/update-resume", element: withSuspense(() => <ProtectedRoute element={withSuspense(UpdateResume_JS)} />) },
    { path: "/view-profile", element: withSuspense(() => <ProtectedRoute element={withSuspense(ConnectionDetails)} />) },
    { path: "/create-group", element: withSuspense(() => <ProtectedRoute element={withSuspense(CreateGroup)} />) },
    { path: "/jobseeker/chats", element: withSuspense(() => <ProtectedRoute element={withSuspense(Chat_JS)} />) },
    { path: "/jobseeker/notification", element: withSuspense(() => <ProtectedRoute element={withSuspense(Job_Notifications)} />) },
  
    ////// EMPLOYER
    { path: "/employer/profile-setup", element: withSuspense(() => <ProtectedRoute element={withSuspense(EmployerProfileSetup)} />) },
    { path: "/employer/home", element: withSuspense(() => <ProtectedRoute element={withSuspense(Home_Emp)} />) },
    { path: "/employer/premium-plan", element: withSuspense(() => <ProtectedRoute element={withSuspense(PricingPlan)} />) },
    { path: '/subscription-checkout', element: withSuspense(() => <ProtectedRoute element={withSuspense(StripePayment)} />) },
    { path: "/employer/profile", element: withSuspense(() => <ProtectedRoute element={withSuspense(EmployerProfile)} />) },
    { path: "/employer/edit-profile", element: withSuspense(() => <ProtectedRoute element={withSuspense(EditEmployerProfile)} />) },
    { path: "/employer/job-manangement", element: withSuspense(() => <ProtectedRoute element={withSuspense(JobManagement)} />) },
    { path: "/employer/create-job", element: withSuspense(() => <ProtectedRoute element={withSuspense(CreateJob)} />) },
    { path: "/employer/job-details", element: withSuspense(() => <ProtectedRoute element={withSuspense(JobDetails)} />) },
    { path: "/employer/edit-job", element: withSuspense(() => <ProtectedRoute element={withSuspense(Edit_Job)} />) },
    { path: "/employer/myconnection-emp", element: withSuspense(() => <ProtectedRoute element={withSuspense(MyConnection_Emp)} />) },
    { path: "/employer/applicant-profile", element: withSuspense(() => <ProtectedRoute element={withSuspense(ApplicantProfile)} />) },
    { path: "/employer/chats", element: withSuspense(() => <ProtectedRoute element={withSuspense(Chat_Emp)} />) },
    { path: "/view-profileemp", element: withSuspense(() => <ProtectedRoute element={withSuspense(ConnectionDetails_Emp)} />) },
    { path: "/employer/notification", element: withSuspense(() => <ProtectedRoute element={withSuspense(Emp_Notifications)} />) },
    { path: "/employer/dashboard", element: withSuspense(() => <ProtectedRoute element={withSuspense(Dashboard)} />) },
    { path: "/employer/job-post-status", element: withSuspense(() => <ProtectedRoute element={withSuspense(JobPostStatus)} />) },
  
    { path: '*', element: withSuspense(NotFoundPage) }
  ]);

  return routes;
}

export default RoutesComponent;