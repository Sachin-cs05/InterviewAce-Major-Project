const mockDelay = (ms = 800) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Authenticates an existing user with email and password.
 * @param {{ email: string, password: string }} credentials
 */
export const loginUser = async (credentials) => {
  await mockDelay(800);

  if (!credentials?.email || !credentials?.password) {
    throw new Error('Please provide both email and password.');
  }

  return {
    user: {
      id: 'usr_001',
      name: credentials.email.split('@')[0].replace('.', ' ').replace(/^\w/, (c) => c.toUpperCase()) || 'Alex Johnson',
      email: credentials.email,
      targetRole: 'Full Stack Engineer',
    },
    token: 'mock-jwt-token-xyz-101',
  };
};

/**
 * Registers a new candidate account.
 * @param {{ name: string, email: string, password: string, targetRole?: string }} userData
 */
export const signupUser = async (userData) => {
  await mockDelay(800);

  if (!userData?.email || !userData?.password || !userData?.name) {
    throw new Error('Name, email, and password are required for registration.');
  }

  return {
    user: {
      id: `usr_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      targetRole: userData.targetRole || 'SDE-1',
    },
    token: `mock-jwt-token-new-${Date.now()}`,
  };
};

/**
 * Authenticates with a pre-configured demo candidate profile.
 */
export const demoLoginUser = async () => {
  await mockDelay(800);

  return {
    user: {
      id: 'usr_demo_42',
      name: 'Dev Candidate',
      email: 'demo@interviewace.ai',
      targetRole: 'SDE-1 (Frontend & React)',
    },
    token: 'mock-jwt-token-demo-42',
  };
};
