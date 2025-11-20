import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getSnacklistById, updateSnacklist, deleteSnacklist } from '@/lib/storage';
import { Snack } from '@/types';

// GET a specific snacklist
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const snacklist = await getSnacklistById(id);

    if (!snacklist) {
      return NextResponse.json(
        { error: 'Snacklist not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(snacklist);
  } catch (error) {
    console.error('Error fetching snacklist:', error);
    return NextResponse.json(
      { error: 'Failed to fetch snacklist' },
      { status: 500 }
    );
  }
}

// PUT update a snacklist (add/remove snacks, rename)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const snacklist = await getSnacklistById(id);

    if (!snacklist) {
      return NextResponse.json(
        { error: 'Snacklist not found' },
        { status: 404 }
      );
    }

    // Handle different update operations
    if (body.action === 'add_snack') {
      const newSnack: Snack = {
        id: uuidv4(),
        name: body.snack.name,
        price: body.snack.price,
        imageUrl: body.snack.imageUrl,
        blinkitUrl: body.snack.blinkitUrl,
        addedAt: new Date().toISOString(),
      };

      const updatedSnacks = [...snacklist.snacks, newSnack];
      const updated = await updateSnacklist(id, { snacks: updatedSnacks });
      return NextResponse.json(updated);
    } else if (body.action === 'remove_snack') {
      const updatedSnacks = snacklist.snacks.filter(s => s.id !== body.snackId);
      const updated = await updateSnacklist(id, { snacks: updatedSnacks });
      return NextResponse.json(updated);
    } else if (body.action === 'rename') {
      const updated = await updateSnacklist(id, { name: body.name });
      return NextResponse.json(updated);
    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error updating snacklist:', error);
    return NextResponse.json(
      { error: 'Failed to update snacklist' },
      { status: 500 }
    );
  }
}

// DELETE a snacklist
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = await deleteSnacklist(id);

    if (!deleted) {
      return NextResponse.json(
        { error: 'Snacklist not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting snacklist:', error);
    return NextResponse.json(
      { error: 'Failed to delete snacklist' },
      { status: 500 }
    );
  }
}
