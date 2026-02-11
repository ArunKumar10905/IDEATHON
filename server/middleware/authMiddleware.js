const jwt = require('jsonwebtoken');
const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'ideathon-6ce3b';
const PUBLIC_KEYS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let publicKeys = {};

// Fetch public keys from Google
const fetchPublicKeys = async () => {
    try {
        const response = await axios.get(PUBLIC_KEYS_URL);
        publicKeys = response.data;
        console.log('Firebase Public Keys updated');
    } catch (error) {
        console.error('Error fetching Firebase public keys:', error.message);
    }
};

// Initial fetch
fetchPublicKeys();
// Refresh keys every 6 hours
setInterval(fetchPublicKeys, 6 * 60 * 60 * 1000);

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // 1. Decode the token to get the header (to find the 'kid')
            const decodedHeader = jwt.decode(token, { complete: true });
            if (!decodedHeader || !decodedHeader.header.kid) {
                return res.status(401).json({ message: 'Invalid token format' });
            }

            const kid = decodedHeader.header.kid;
            const publicKey = publicKeys[kid];

            if (!publicKey) {
                // If kid not found, maybe keys are stale, try fetching again
                await fetchPublicKeys();
                const refreshedKey = publicKeys[kid];
                if (!refreshedKey) {
                    return res.status(401).json({ message: 'Invalid token signature key' });
                }
            }

            // 2. Verify the token using the public key
            // Firebase ID tokens are RS256
            const decodedToken = jwt.verify(token, publicKeys[kid], {
                algorithms: ['RS256'],
                audience: PROJECT_ID,
                issuer: `https://securetoken.google.com/${PROJECT_ID}`,
            });

            req.user = decodedToken;

            // Simple admin check
            const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || 'admin@example.com').split(',').map(e => e.trim());

            if (ADMIN_EMAILS.includes(decodedToken.email)) {
                req.user.role = 'admin';
            } else {
                req.user.role = 'user';
            }

            return next();
        } catch (error) {
            console.error('Token verification failed:', error.message);
            return res.status(401).json({ message: `Not authorized: ${error.message}` });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        return next();
    } else {
        return res.status(403).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin: isAdmin };
