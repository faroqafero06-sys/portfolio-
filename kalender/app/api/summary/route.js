import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

function respond(status, data = null, message = '', code = 200) {
  return NextResponse.json({ status, data, message }, { status: code });
}

export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) return respond('error', null, 'Unauthorized.', 401);

    const { searchParams } = new URL(request.url);

    const totals = (await query(
      `SELECT COALESCE(SUM(CASE WHEN type='income' THEN amount ELSE 0 END),0) AS income,
              COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) AS expense
       FROM transactions WHERE user_id=?`, [user.id]))[0];

    const todayExpense = parseFloat((await query(
      `SELECT COALESCE(SUM(amount),0) AS total FROM transactions
       WHERE type='expense' AND date=CURDATE() AND user_id=?`, [user.id]))[0].total);

    const income  = parseFloat(totals.income);
    const expense = parseFloat(totals.expense);
    const balance = income - expense;

    const now   = new Date();
    const daysInMonth          = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const calendarRemainingDays = daysInMonth - now.getDate() + 1;
    const requestedDays         = parseInt(searchParams.get('days') || '0', 10);
    let   remainingDays         = requestedDays > 0 ? requestedDays : calendarRemainingDays;
    let   dailyBudget           = remainingDays > 0 ? balance / remainingDays : balance;

    const activePeriodRow = (await query(
      'SELECT * FROM financial_periods WHERE is_active=1 AND user_id=? ORDER BY id DESC LIMIT 1', [user.id]))[0] || null;

    let period      = null;
    let periodStatus = 'NO_PERIOD';
    let alertStatus  = 'NO_PERIOD';

    if (activePeriodRow) {
      const today = new Date(); today.setHours(0,0,0,0);
      const start = new Date(`${activePeriodRow.start_date}T00:00:00`);
      const end   = new Date(`${activePeriodRow.end_date}T00:00:00`);
      const periodRemainingDays = Math.max(0, Math.round((end - today) / 86400000));
      periodStatus = (today >= start && today <= end) ? 'ACTIVE' : (today > end ? 'EXPIRED' : 'PENDING');
      const periodDailyBudget  = activePeriodRow.budget_mode === 'auto'
        ? (periodRemainingDays > 0 ? balance / periodRemainingDays : 0)
        : parseFloat(activePeriodRow.daily_budget);

      period = {
        id: activePeriodRow.id, start_date: activePeriodRow.start_date, end_date: activePeriodRow.end_date,
        total_days: activePeriodRow.total_days, sisa_hari: periodRemainingDays,
        budget_mode: activePeriodRow.budget_mode, daily_budget: Math.round(periodDailyBudget * 100) / 100,
        linked_income_id: activePeriodRow.linked_income_id ?? null,
        periode_aktif: periodStatus === 'ACTIVE', periode_status: periodStatus,
      };
      dailyBudget  = periodDailyBudget;
      remainingDays = periodRemainingDays;
      alertStatus  = periodStatus === 'ACTIVE' ? (todayExpense > periodDailyBudget ? 'WARNING' : 'SAFE') : periodStatus;
    } else {
      dailyBudget  = 0;
      remainingDays = 0;
    }

    const r = (v) => Math.round(v * 100) / 100;
    return respond('success', {
      saldo: r(balance), total_income: r(income), total_expense: r(expense),
      income: r(income), expense: r(expense), balance: r(balance),
      remaining_days: remainingDays, calendar_remaining_days: calendarRemainingDays,
      is_custom_days: requestedDays > 0, daily_budget: r(dailyBudget),
      period, sisa_hari: remainingDays, budget_mode: period?.budget_mode ?? null,
      period_status: periodStatus, today_expense: r(todayExpense), alert_status: alertStatus,
      status_today: alertStatus === 'WARNING' ? 'warning' : alertStatus === 'SAFE' ? 'safe' : 'no_period',
    }, 'Ringkasan berhasil dihitung.');
  } catch (e) { return respond('error', null, e.message, 500); }
}
