export const runtime = "nodejs";
import { NextResponse } from 'next/server';
import InOut from '@/models/InOut';
import UserModel from '@/models/user';
import {dbconnect} from '@/lib/connectdb';

export async function POST(req) {
  try {
    // Connect to the database
    await dbconnect();

    // Parse request body
    const { email, limit = 10, page = 1 } = await req.json();

    // Validate input
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const userExists = await UserModel.exists({ email });
    if (!userExists) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Calculate skip value for pagination
    const skip = (page - 1) * limit;

    // Aggregation pipeline with pagination
    const pipeline = [
      {
        $match: {
          email: email
        }
      },
      {
        $sort: {
          time: -1
        }
      },
      {
        $skip: skip
      },
      {
        $limit: parseInt(limit)
      },
      {
        $project: {
          _id: 1,
          email: 1,
          msg: 1,
          fileName: 1,
          filePath: 1,
          fileSize: 1,
          fileType: 1,
          time: 1,
          createdAt: 1
        }
      }
    ];

    // Get total count for pagination metadata
    const totalCount = await InOut.countDocuments({ email });
    const totalPages = Math.ceil(totalCount / limit);

    // Execute aggregation
    const data = await InOut.aggregate(pipeline);

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        totalItems: totalCount,
        totalPages,
        currentPage: parseInt(page),
        itemsPerPage: parseInt(limit),
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      }
    }, { status: 200 });

  } catch (error) {
    console.error('Error in getting data:', error);
    return NextResponse.json(
      { 
        error: 'Internal Server Error',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}