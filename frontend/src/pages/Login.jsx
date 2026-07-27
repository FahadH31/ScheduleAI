import { Link } from "react-router-dom";
import GoogleLoginButton from "../components/GoogleLoginButton";
import { GoogleOAuthProvider } from "@react-oauth/google";
import LoginGraphic from "../assets/login_graphic.png"
import Logo from "../assets/logo.png"

function Login() {
    const GoogleClientID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    return (
        <GoogleOAuthProvider clientId={GoogleClientID}>
            <div className='flex h-[100vh] flex-col sm:flex-row text-center animate-fadeIn'>
                <div id='left-side' className='flex flex-col text-center w-[50vw] bg-white justify-items-center max-sm:w-[100vw] 
            max-sm:mb-10 max-sm:p-2 max-sm:h-[50vh] max-sm:p-5'>
                    <div id='branding' className='flex justify-self-start mt-5 ml-5 max-sm:hidden'>
                        <img src={Logo} alt="ScheduleAI Logo" className='w-[3vw] 2xl:w-[1.5vw]'></img>
                        <p className='ml-2 my-auto font-semibold'>ScheduleAI</p>
                    </div>
                    <p className='mt-32 text-4xl font-bold max-sm:text-3xl max-sm:mt-12'>Connect your account</p>
                    <p className='mt-3 text-xl font-light max-sm:text-lg'>Manage your Google Calendar using artificial intelligence.</p>
                    <GoogleLoginButton />
                    <div className='ml-auto mr-auto mt-auto mb-5 flex space-x-6 text-sm text-blue-600 font-medium'>
                        <Link to="/about" className='hover:text-blue-800 hover:underline'>About</Link>
                        <Link to="/privacy" className='hover:text-blue-800 hover:underline'>Privacy Policy</Link>
                        <Link to="/terms" className='hover:text-blue-800 hover:underline'>Terms of Service</Link>
                    </div>
                </div>
                <div id='right-side' className='relative flex flex-col flex-direction-col w-[50vw] bg-[#065AD8] 
            justify-center items-center max-sm:w-[100vw] max-sm:h-[75vh] max-sm:p-2'>
                    <img src={LoginGraphic} alt="Login Screen Graphic" className="w-[32vw] h-[32vw] 2xl:w-[25vw] 2xl:h-[25vw]
                max-sm:w-[75vw] max-sm:h-[75vw] max-lg:w-[40vw] max-lg:h-[40vw]"></img>
                    <p className='text-2xl font-bold text-white max-sm:text-xl max-lg:text-3xl'>Enhance your productivity with AI</p>
                    <p className='text-base mt-2 font-[300] text-white max-sm:text-lg max-lg:text-lg'>Allow an assistant to handle all your scheduling needs.</p>
                </div>
            </div>
        </GoogleOAuthProvider>
    )
}

export default Login;