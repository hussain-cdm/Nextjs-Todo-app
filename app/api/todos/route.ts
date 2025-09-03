import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../generated/prisma';

const prisma = new PrismaClient();

// GET /api/todos - Fetch all todos
export async function GET() {
    try {
        const todos = await prisma.todo.findMany({
            orderBy: { id: 'desc' },
        });
        return NextResponse.json(todos);
    } catch (error) {
        console.error('Error fetching todos:', error);
        return NextResponse.json({ error: 'Failed to fetch todos' }, { status: 500 });
    }
}

// POST /api/todos - Create a new todo
export async function POST(request: NextRequest) {
    try {
        const { title } = await request.json();

        if (!title || title.trim() === '') {
            return NextResponse.json({ error: 'Title is required' }, { status: 400 });
        }

        const todo = await prisma.todo.create({
            data: { title: title.trim() }
        });

        return NextResponse.json(todo, { status: 201 });
    } catch (error) {
        console.error('Error creating todo:', error);
        return NextResponse.json({ error: 'Failed to create todo' }, { status: 500 });
    }
}

// DELETE /api/todos - Delete all completed todos
export async function DELETE() {
    try {
        const result = await prisma.todo.deleteMany({
            where: { is_completed: true }
        });

        return NextResponse.json({
            message: `${result.count} completed todos deleted successfully`,
            deletedCount: result.count
        });
    } catch (error) {
        console.error('Error deleting completed todos:', error);
        return NextResponse.json({ error: 'Failed to delete completed todos' }, { status: 500 });
    }
}
