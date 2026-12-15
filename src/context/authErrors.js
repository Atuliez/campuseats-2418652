const MESSAGES = {
    'auth/invalid-credential': 'Wrong email or password dude.',
    'auth/invalid-email': 'That email address aint valid bro.',
    'auth/email-already-in-use': 'An account with this email already exists. Log in instead darling.',
    'auth/weak-password': 'Password must be at least 6 characters bcuz be fr dude.',
    'auth/too-many-requests': 'Too many attempts. Wait a minute and try again. Patience is a virtue.',
    'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
    'auth/popup-blocked': 'Your browser blocked the Google pop-up. Allow pop-ups for localhost for me please.',
    'auth/network-request-failed': 'No connection. Check your internet and try again lil buddy.',
}

export function authErrorMessage(error) {
    return MESSAGES[error.code] ?? 'Something went wrong. Please try again lil buddy.'
}
