import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import image from '../assets/images/download.jpg'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'
import { setDoc, doc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './Firebase'
import swal from 'sweetalert'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'

function Auth() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isLogin, setIsLogin] = useState(true) // toggle between login/register

  // Set form based on URL path on component mount
  useEffect(() => {
    if (location.pathname === '/register') {
      setIsLogin(false)
    } else {
      setIsLogin(true)
    }
  }, [location.pathname])

  // Register form state
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Login form state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // UI state
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showLoginPassword, setShowLoginPassword] = useState(false)

  // refs for register inputs
  const fullNameRef = useRef(null)
  const phoneRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const confirmPasswordRef = useRef(null)

  // refs for login inputs
  const loginEmailRef = useRef(null)
  const loginPasswordRef = useRef(null)

  // password strength helper
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'Very Weak', color: 'bg-red-500', pct: 0 }
    let score = 0
    if (pwd.length >= 8) score++
    if (/[a-z]/.test(pwd)) score++
    if (/[A-Z]/.test(pwd)) score++
    if (/[0-9]/.test(pwd)) score++
    if (/[^A-Za-z0-9]/.test(pwd)) score++

    const pct = Math.min(100, Math.round((score / 5) * 100))
    let label = 'Very Weak'
    let color = 'bg-red-500'
    if (score <= 1) { label = 'Very Weak'; color = 'bg-red-500' }
    else if (score === 2) { label = 'Weak'; color = 'bg-orange-400' }
    else if (score === 3) { label = 'Medium'; color = 'bg-yellow-400' }
    else if (score === 4) { label = 'Strong'; color = 'bg-green-400' }
    else if (score === 5) { label = 'Very Strong'; color = 'bg-green-600' }

    return { score, label, color, pct }
  }

  // Register validation and submit
  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    const fullNameVal = fullNameRef.current?.value?.trim() ?? fullName.trim()
    const phoneVal = phoneRef.current?.value ?? phone
    const emailVal = emailRef.current?.value?.trim() ?? email.trim()
    const passwordVal = passwordRef.current?.value ?? password
    const confirmPasswordVal = confirmPasswordRef.current?.value ?? confirmPassword

    const errs = {}
    if (!fullNameVal) errs.fullName = 'Full name is required'
    if (!phoneVal) errs.phone = 'Phone number is required'
    else if (phoneVal.length < 6) errs.phone = 'Enter a valid phone number'
    if (!emailVal) errs.email = 'Email is required'
    else {
      const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i
      if (!re.test(emailVal)) errs.email = 'Enter a valid email address'
    }
    if (!passwordVal) errs.password = 'Password is required'
    else if (passwordVal.length < 6) errs.password = 'Password must be at least 6 characters'
    if (passwordVal !== confirmPasswordVal) errs.confirmPassword = 'Passwords do not match'

    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }

    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 800))

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, emailVal, passwordVal)
      const user = userCredential.user

      await setDoc(doc(db, 'users', user.uid), {
        fullName: fullNameVal,
        phone: phoneVal,
        email: emailVal,
        createdAt: serverTimestamp(),
      })

      await sendEmailVerification(user)

      await swal('Registration successful', 'A verification email has been sent to your email address. Please verify your email before logging in.', 'success')
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      const code = err?.code || ''
      if (code === 'auth/email-already-in-use') setErrors({ submit: 'Email already in use' })
      else if (code === 'auth/invalid-email') setErrors({ submit: 'Invalid email address' })
      else if (code === 'auth/weak-password') setErrors({ submit: 'Password is too weak' })
      else setErrors({ submit: err.message || 'Registration failed' })
      swal('Registration error', err.message || 'Registration failed', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Login validation and submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    const emailVal = loginEmailRef.current?.value?.trim() ?? loginEmail.trim()
    const passwordVal = loginPasswordRef.current?.value ?? loginPassword

    const errs = {}
    if (!emailVal) errs.loginEmail = 'Email is required'
    if (!passwordVal) errs.loginPassword = 'Password is required'

    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }

    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 800))

    try {
      await signInWithEmailAndPassword(auth, emailVal, passwordVal)
      await swal('Login successful', 'Welcome back!', 'success')
      setTimeout(() => navigate('/'), 1200)
    } catch (err) {
      const code = err?.code || ''
      if (code === 'auth/user-not-found') setErrors({ submit: 'Email not found' })
      else if (code === 'auth/wrong-password') setErrors({ submit: 'Incorrect password' })
      else setErrors({ submit: err.message || 'Login failed' })
      swal('Login error', err.message || 'Login failed', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='w-full h-screen flex'>
      <div className="w-1/2 h-full flex items-center justify-center">
        <img src={image} alt="" className='w-[95%] h-[95%] rounded-tr-3xl rounded-bl-3xl' />
      </div>

      <div className="w-1/2 h-full flex items-center justify-center">
        <div className="w-3/4 mx-auto flex flex-col justify-center h-full gap-6 relative overflow-hidden">
          <h2 className='text-center text-7xl rotate-45 opacity-30 font-extrabold bg-linear-to-r from-[#00FF04] to-[#FFA60C] bg-clip-text text-transparent '>Jasiri Store</h2>

          {/* Register Form */}
          <div
            className={`absolute inset-0 transition-all duration-500 ${
              isLogin ? 'opacity-0 pointer-events-none translate-x-full' : 'opacity-100 translate-x-0'
            }`}
          >
            <div className="w-3/4 mx-auto flex flex-col justify-center h-full gap-6">
              <h2 className='text-base font-semibold text-center'>Create Your Account</h2>

              <form onSubmit={handleRegisterSubmit} className='flex flex-col gap-4' noValidate>
                <div className="w-full flex flex-col justify-center gap-2">
                  <label htmlFor="fullname">Full Name <span className="text-red-500">*</span></label>
                  <input ref={fullNameRef} id="fullname" value={fullName} onChange={(e) => setFullName(e.target.value)} type="text" placeholder='Full Name' className='border border-gray-400 rounded-lg px-4 py-2 focus:outline-green-400'/>
                  {errors.fullName && <p className='text-sm text-red-500'>{errors.fullName}</p>}
                </div>

                <div className="w-full flex flex-col justify-center gap-2">
                  <label htmlFor="phone">Phone number <span className="text-red-500">*</span></label>
                  <input ref={phoneRef} required id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder='Phone number' className='border border-gray-400 rounded-lg px-4 py-2 focus:outline-green-400'/>
                  {errors.phone && <p className='text-sm text-red-500'>{errors.phone}</p>}
                </div>

                <div className="w-full flex flex-col justify-center gap-2">
                  <label htmlFor="email">Email Address <span className="text-red-500">*</span></label>
                  <input ref={emailRef} id="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder='Email Address' className='border border-gray-400 rounded-lg px-4 py-2 focus:outline-green-400'/>
                  {errors.email && <p className='text-sm text-red-500'>{errors.email}</p>}
                </div>

                <div className="w-full flex flex-col justify-center gap-2">
                  <label htmlFor="password">Password <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input ref={passwordRef} id="password" value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} placeholder='Password' className='w-full border border-gray-400 rounded-lg px-4 py-2 focus:outline-green-400 pr-10'/>
                    <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600">
                      {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                    </button>
                  </div>
                  {errors.password && <p className='text-sm text-red-500'>{errors.password}</p>}
                  {password.length > 0 && (
                    <div className="mt-2">
                      {(() => {
                        const s = getPasswordStrength(password)
                        return (
                          <>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className={`${s.color}`} style={{ width: `${s.pct}%`, height: '100%' }} />
                            </div>
                            <div className="text-sm mt-1">
                              <span className="font-medium">Strength:</span> <span className="ml-2">{s.label}</span>
                            </div>
                          </>
                        )
                      })()}
                    </div>
                  )}
                </div>

                <div className="w-full flex flex-col justify-center gap-2">
                  <label htmlFor="confirmPassword">Confirm Password <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input ref={confirmPasswordRef} id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type={showConfirm ? 'text' : 'password'} placeholder='Confirm Password' className='w-full border border-gray-400 rounded-lg px-4 py-2 focus:outline-green-400 pr-10'/>
                    <button type="button" aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'} onClick={() => setShowConfirm(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600">
                      {showConfirm ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className='text-sm text-red-500'>{errors.confirmPassword}</p>}
                </div>

                <div className="w-full flex flex-col justify-center items-center gap-2">
                  <button type="submit" disabled={isSubmitting} className='w-1/2 bg-[#00FF04] py-2 px-4 rounded-lg hover:bg-green-400 text-white transition disabled:opacity-60'>
                    {isSubmitting ? 'Registering...' : 'Register'}
                  </button>
                  {errors.submit && <p className='text-sm text-red-500 mt-2'>{errors.submit}</p>}
                </div>
              </form>

              <p className='text-center'>Already have an account? <button onClick={() => setIsLogin(true)} className='text-green-500 hover:underline font-semibold'>Login here</button></p>
            </div>
          </div>

          {/* Login Form */}
          <div
            className={`absolute inset-0 transition-all duration-500 ${
              isLogin ? 'opacity-100 translate-x-0' : 'opacity-0 pointer-events-none -translate-x-full'
            }`}
          >
            <div className="w-3/4 mx-auto flex flex-col justify-center h-full gap-6">
              <h2 className='text-base font-semibold text-center'>Login to Your Account</h2>

              <form onSubmit={handleLoginSubmit} className='flex flex-col gap-4' noValidate>
                <div className="w-full flex flex-col justify-center gap-2">
                  <label htmlFor="loginEmail">Email Address <span className="text-red-500">*</span></label>
                  <input ref={loginEmailRef} id="loginEmail" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} type="email" placeholder='Email Address' className='border border-gray-400 rounded-lg px-4 py-2 focus:outline-green-400'/>
                  {errors.loginEmail && <p className='text-sm text-red-500'>{errors.loginEmail}</p>}
                </div>

                <div className="w-full flex flex-col justify-center gap-2">
                  <label htmlFor="loginPassword">Password <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input ref={loginPasswordRef} id="loginPassword" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} type={showLoginPassword ? 'text' : 'password'} placeholder='Password' className='w-full border border-gray-400 rounded-lg px-4 py-2 focus:outline-green-400 pr-10'/>
                    <button type="button" aria-label={showLoginPassword ? 'Hide password' : 'Show password'} onClick={() => setShowLoginPassword(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600">
                      {showLoginPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                    </button>
                  </div>
                  {errors.loginPassword && <p className='text-sm text-red-500'>{errors.loginPassword}</p>}
                </div>

                <div className="w-full flex flex-col justify-center items-center gap-2">
                  <button type="submit" disabled={isSubmitting} className='w-1/2 bg-[#00FF04] py-2 px-4 rounded-lg hover:bg-green-400 text-white transition disabled:opacity-60'>
                    {isSubmitting ? 'Logging in...' : 'Login'}
                  </button>
                  {errors.submit && <p className='text-sm text-red-500 mt-2'>{errors.submit}</p>}
                </div>
              </form>

              <p className='text-center'>Don't have an account? <button onClick={() => setIsLogin(false)} className='text-green-500 hover:underline font-semibold'>Create one</button></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth
