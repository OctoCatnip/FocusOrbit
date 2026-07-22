'use server';

import { prisma } from "../lib/prisma";
import { revalidatePath } from "next/cache";

// Fetch all dashboard data
export async function getDashboardData() {
    const tasks = await prisma.task.findMany({
        orderBy: { createdAt: 'desc' }
    });
    
    let settings = await prisma.userSetting.findUnique({ where: { id: 1 } });
    
    if (!settings) {
        settings = await prisma.userSetting.create({
            // Fixed 'Light' -> 'light' (lowercase to match toggle condition)
            data: { id: 1, themeMode: 'light', activityLogs: {} }
        });
    }

    // Returned 'tasks' instead of 'task' for clarity
    return { tasks, settings };
}

// Add Task
export async function addTask(title: string) {
    await prisma.task.create({
        data: { title, column: 'todo' },
    });
    revalidatePath('/');
}

// Move Task Column
export async function moveTask(id: string, column: string) {
    await prisma.task.update({
        where: { id },
        data: { column },
    });
    revalidatePath('/');
}

// Delete Task
export async function deleteTask(id: string) {
    await prisma.task.delete({
        where: { id },
    });
    revalidatePath('/');
}

// Toggle Dark/Light Clay Theme
export async function toggleThemeMode() {
    const current = await prisma.userSetting.findUnique({ where: { id: 1 } });
    const newTheme = current?.themeMode === 'dark' ? 'light' : 'dark';

    await prisma.userSetting.update({
        where: { id: 1 },
        data: { themeMode: newTheme }
    });
    
    revalidatePath('/');
    return newTheme;
}

// Log Timer Completion
export async function logFocusSession() {
    const current = await prisma.userSetting.findUnique({ where: { id: 1 } });
    const today = new Date().toISOString().split('T')[0];

    const logs = (current?.activityLogs as Record<string, number>) || {};
    logs[today] = (logs[today] || 0) + 1;

    await prisma.userSetting.update({
        where: { id: 1 },
        data: { activityLogs: logs },
    });
    
    revalidatePath('/');
}