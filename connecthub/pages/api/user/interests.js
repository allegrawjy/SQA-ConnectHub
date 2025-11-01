import dbConnect from '@/lib/dbConnect';
import User from '@/models/user';
import { verifyToken } from '@/lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  await dbConnect();

  try {
    // Verify JWT token
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const decoded = verifyToken(token);
    const userId = decoded.userId;

    const { interests } = req.body;

    // Validation
    if (!Array.isArray(interests)) {
      return res.status(400).json({ 
        message: 'Interests must be an array' 
      });
    }

    const validInterests = ['padel', 'badminton', 'travel', 'shopping', 'fitness', 'pilates', 'cooking', 'photography', 'gaming', 'movies'];
    const invalidInterests = interests.filter(i => !validInterests.includes(i));
    
    if (invalidInterests.length > 0) {
      return res.status(400).json({ 
        message: `Invalid interests: ${invalidInterests.join(', ')}` 
      });
    }

    // Update user interests
    const user = await User.findByIdAndUpdate(
      userId,
      { 
        interests,
        profileComplete: true
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Interests updated successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        interests: user.interests,
        profileComplete: user.profileComplete
      }
    });
  } catch (error) {
    console.error('Update interests error:', error);
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' });
    }
    res.status(500).json({ 
      message: 'Something went wrong while updating interests' 
    });
  }
}