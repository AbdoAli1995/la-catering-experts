#!/usr/bin/env node
/**
 * Monthly per-company referral report.
 *
 * Reads a CSV export of referral_click events (see
 * src/lib/referralTracking.ts) and aggregates website and phone clicks
 * per company per month.
 *
 * Usage:
 *   node scripts/referral-report.mjs events.csv [--month=YYYY-MM] [--out=report.csv]
 *
 * Without --month, every month present in the export is reported.
 * Without --out, the CSV report is written to stdout.
 *
 * Recognised columns (aliases in parentheses):
 *   timestamp (date, created_at, event_date), company (company_name,
 *   data_company), click_type (type, event, event_name),
 *   destination (url, href, link_url).
 */

import { readFileSync, writeFileSync } from 'node:fs';

const NL = String.fromCharCode(10);
const CR = String.fromCharCode(13);

function usage() {
  return [
    'Usage: node scripts/referral-report.mjs <events.csv> [--month=YYYY-MM] [--out=report.csv]',
    '',
    'Aggregates referral_click events into a monthly per-company CSV:',
    'month,company,website_clicks,phone_clicks,total_clicks',
  ].join(NL);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === NL || ch === CR) {
      if (ch === CR && text[i + 1] === NL) i += 1;
      row.push(field);
      field = '';
      if (row.length > 1 || row[0].trim() !== '') rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    if (row.length > 1 || row[0].trim() !== '') rows.push(row);
  }
  return rows;
}

function normalizeHeader(value) {
  return value.trim().toLowerCase().split(' ').join('_').split('-').join('_');
}

function columnIndex(headers, aliases) {
  for (const alias of aliases) {
    const index = headers.indexOf(alias);
    if (index !== -1) return index;
  }
  return -1;
}

function monthOf(value) {
  const text = String(value ?? '').trim();
  if (text.length >= 7 && text[4] === '-') return text.slice(0, 7);
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return '';
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return date.getUTCFullYear() + '-' + month;
}

function csvField(value) {
  const text = String(value);
  if (text.includes(',') || text.includes('"') || text.includes(NL)) {
    return '"' + text.split('"').join('""') + '"';
  }
  return text;
}

function main(argv) {
  let input = '';
  let month = '';
  let out = '';
  for (const arg of argv) {
    if (arg === '--help' || arg === '-h') {
      console.log(usage());
      return 0;
    } else if (arg.startsWith('--month=')) {
      month = arg.slice('--month='.length);
    } else if (arg.startsWith('--out=')) {
      out = arg.slice('--out='.length);
    } else if (!input) {
      input = arg;
    }
  }
  if (!input) {
    console.error(usage());
    return 1;
  }

  const rows = parseCsv(readFileSync(input, 'utf8'));
  if (rows.length === 0) {
    console.error('No rows found in ' + input);
    return 1;
  }

  const headers = rows[0].map(normalizeHeader);
  const dateCol = columnIndex(headers, ['timestamp', 'date', 'created_at', 'event_date']);
  const companyCol = columnIndex(headers, ['company', 'company_name', 'data_company']);
  const typeCol = columnIndex(headers, ['click_type', 'type', 'event', 'event_name']);
  const destCol = columnIndex(headers, ['destination', 'url', 'href', 'link_url']);
  if (dateCol === -1 || companyCol === -1) {
    console.error('Expected timestamp and company columns; got: ' + headers.join(', '));
    return 1;
  }

  const totals = new Map();
  for (const row of rows.slice(1)) {
    const rowMonth = monthOf(row[dateCol]);
    if (!rowMonth || (month && rowMonth !== month)) continue;
    const company = String(row[companyCol] ?? '').trim() || 'unknown';
    const type = typeCol === -1 ? '' : String(row[typeCol] ?? '').toLowerCase();
    const destination = destCol === -1 ? '' : String(row[destCol] ?? '').toLowerCase();
    const isPhone =
      type.includes('phone') || type.includes('tel') || destination.startsWith('tel:');
    const key = rowMonth + '|' + company;
    const entry = totals.get(key) ?? {
      month: rowMonth,
      company,
      website: 0,
      phone: 0,
    };
    if (isPhone) entry.phone += 1;
    else entry.website += 1;
    totals.set(key, entry);
  }

  const report = [...totals.values()].sort((a, b) => {
    if (a.month !== b.month) return a.month < b.month ? -1 : 1;
    const totalDiff = b.website + b.phone - (a.website + a.phone);
    if (totalDiff !== 0) return totalDiff;
    return a.company.localeCompare(b.company);
  });

  const lines = ['month,company,website_clicks,phone_clicks,total_clicks'];
  for (const entry of report) {
    lines.push(
      [entry.month, entry.company, entry.website, entry.phone, entry.website + entry.phone]
        .map(csvField)
        .join(','),
    );
  }
  const csv = lines.join(NL) + NL;

  if (out) {
    writeFileSync(out, csv);
    console.error('Wrote ' + report.length + ' company rows to ' + out);
  } else {
    process.stdout.write(csv);
  }
  return 0;
}

process.exitCode = main(process.argv.slice(2));
