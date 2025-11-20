import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getAllSnacklists, createSnacklist } from '@/lib/storage';
import { Snacklist } from '@/types';

// GET all snacklists
export async function GET() {
  try {
    const snacklists = await getAllSnacklists();
    return NextResponse.json(snacklists);
  } catch (error) {
    console.error('Error fetching snacklists:', error);
    return NextResponse.json(
      { error: 'Failed to fetch snacklists' },
      { status: 500 }
    );
  }
}

// POST create a new snacklist
export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      );
    }

    const newSnacklist: Snacklist = {
      id: uuidv4(),
      name,
      snacks: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const created = await createSnacklist(newSnacklist);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Error creating snacklist:', error);
    return NextResponse.json(
      { error: 'Failed to create snacklist' },
      { status: 500 }
    );
  }
}
