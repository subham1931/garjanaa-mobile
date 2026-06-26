export function getSignInErrorMessage(error?: string | null): string {
  if (!error) return 'Sign in failed. Please try again.';
  if (error === 'CredentialsSignin') {
    return 'Invalid email/username or password.';
  }
  if (error === 'Configuration' || error === 'CallbackRouteError') {
    return 'Server error during sign in. Check server configuration.';
  }
  return 'Sign in failed. Please try again.';
}
