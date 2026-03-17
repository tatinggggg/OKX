import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Brush } from "recharts";
import { BASE_T } from './Shared';

export function CoinChart({ data, chartType="Line", color="#5cb800", up, height=160, interactive=false }: any) {
  const c = up ? BASE_T.profit : BASE_T.loss;
  const gradId = `grad_${color.replace("#","")}`;
  const fmt = (v: number) => v > 1000 ? `$${(v/1000).toFixed(1)}K` : v > 1 ? `$${v.toFixed(2)}` : `$${v.toFixed(4)}`;

  if (chartType==="Bar") return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{top:4,right:4,bottom:0,left:0}}>
        <XAxis dataKey="time" hide/>
        <YAxis hide domain={["auto","auto"]}/>
        {interactive && <Tooltip contentStyle={{ background:"#fff", border:`1px solid ${BASE_T.border}`, borderRadius:8, fontSize:11 }} formatter={(v: number)=>[fmt(v),"Price"]} labelStyle={{ color:BASE_T.text4, fontSize:10 }}/>}
        <Bar dataKey="price" fill={c} radius={[2,2,0,0]} maxBarSize={8}/>
        {interactive && <Brush dataKey="time" height={20} stroke={BASE_T.border} fill={BASE_T.layer2} travellerWidth={8} />}
      </BarChart>
    </ResponsiveContainer>
  );

  const ChartComp = chartType==="Area" ? AreaChart : LineChart;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ChartComp data={data} margin={{top:4,right:4,bottom:0,left:0}}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={c} stopOpacity={0.2}/>
            <stop offset="95%" stopColor={c} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="time" hide/>
        <YAxis hide domain={["auto","auto"]}/>
        {interactive && <Tooltip contentStyle={{ background:"#fff", border:`1px solid ${BASE_T.border}`, borderRadius:8, fontSize:11 }} formatter={(v: number)=>[fmt(v),"Price"]} labelStyle={{ color:BASE_T.text4, fontSize:10 }}/>}
        {chartType==="Area"
          ? <Area type="monotone" dataKey="price" stroke={c} fill={`url(#${gradId})`} strokeWidth={1.5} dot={false}/>
          : <Line type="monotone" dataKey="price" stroke={c} strokeWidth={1.5} dot={false} activeDot={{r:4,fill:c}}/>
        }
        {interactive && <Brush dataKey="time" height={20} stroke={BASE_T.border} fill={BASE_T.layer2} travellerWidth={8} />}
      </ChartComp>
    </ResponsiveContainer>
  );
}

export function genChartData(basePrice: number, volatility=0.02, points=50, trend=0) {
  const data = [];
  let p = basePrice;
  const now = Date.now();
  for (let i = 0; i < points; i++) {
    const t = new Date(now - (points - i) * 3600000);
    const chg = (Math.random() - 0.48 + trend * 0.02) * volatility;
    p = p * (1 + chg);
    const o = p;
    const hi = p * (1 + Math.random() * 0.005);
    const lo = p * (1 - Math.random() * 0.005);
    const cl = lo + Math.random() * (hi - lo);
    data.push({
      time: `${t.getMonth()+1}/${t.getDate()} ${t.getHours()}:00`,
      price: parseFloat(p.toFixed(p > 100 ? 2 : 4)),
      open: parseFloat(o.toFixed(p > 100 ? 2 : 4)),
      high: parseFloat(hi.toFixed(p > 100 ? 2 : 4)),
      low:  parseFloat(lo.toFixed(p > 100 ? 2 : 4)),
      close:parseFloat(cl.toFixed(p > 100 ? 2 : 4)),
      vol:  parseFloat((Math.random() * 1000 + 100).toFixed(0)),
    });
  }
  return data;
}

const CHART_CACHE: Record<string, any> = {};
export function getCoinChart(symbol: string, basePrice: number, up: boolean) {
  if (!CHART_CACHE[symbol]) {
    CHART_CACHE[symbol] = genChartData(basePrice, 0.025, 60, up ? 0.3 : -0.3);
  }
  return CHART_CACHE[symbol];
}
