import React, { useState, useEffect } from "react";
import axios from "axios";

const FormLog = () => {
  const [data, setData] = useState([]);
  const [action, setAction] = useState("all");

  /*
  const loadLog = async () => {
    try{
      const res = await axios.get('http://localhost:3000/api/log')

      if (action === 'all'){
        setData(res.data);
      }else
    }catch(err){
      console.log(err);
    }
      -----
      await axios.get("http://localhost:3000/api/log")
      .then((res) => {
        setData(res.data);

        if(data.action == 'accept'){
          setData(res.data='accept');
        }
      })
      .catch((err) => {
        console.log(err);
      });
      -----
  };
  */

  const loadLog = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/log");

      const logs = Array.isArray(res.data) ? res.data : [];

      if (action === "all") {
        setData(logs);
      } else {
        setData(logs.filter((item) => item.action === action));
      }
    } catch (err) {
      console.log(err);
    }
  };

  // *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*
  useEffect(() => {
    loadLog();
  }, []);
  // *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

  return (
    <div>
      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-sm">
        <h1 className="text-xl font-bold uppercase tracking-widest text-cyan-500">
          Search Filter
        </h1>
        <div className="grid grid-cols-1 gap-10 mt-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">
              Search Filter
            </label>
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <select
                  className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                >
                  <option value="all">แสดงทั้งหมด</option>
                  <option value="labOrder">labOrder</option>
                  <option value="labResult">labResult</option>
                  <option value="receive">receive</option>
                  <option value="accept">accept</option>
                  <option value="approve">approve</option>
                  <option value="reapprove">reapprove</option>
                  <option value="unapprove">unapprove</option>
                  <option value="unreceive">unreceive</option>
                  <option value="rerun">rerun</option>
                  <option value="save">save</option>
                  <option value="listTransactions">listTransactions</option>
                  <option value="getTransaction">getTransaction</option>
                  <option value="analyzerResult">analyzerResult</option>
                  <option value="analyzerRequest">analyzerRequest</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>

              <button
                onClick={loadLog}
                className="rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-95"
              >
                ค้นหา
              </button>
            </div>
          </div>

          {/* Time Stamp */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">
              Time Stamp
            </label>
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <input className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"></input>
              </div>

              <button
                onClick={loadLog}
                className="rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-95"
              >
                ค้นหา
              </button>
            </div>
          </div>

          {/* User */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">
              User
            </label>
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <input className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"></input>
              </div>

              <button
                onClick={loadLog}
                className="rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-95"
              >
                ค้นหา
              </button>
            </div>
          </div>

          {/* Status Code */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">
              Status Code
            </label>
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <input className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20">
                </input>
              </div>

              <button
                onClick={loadLog}
                className="rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-95"
              >
                ค้นหา
              </button>
            </div>
          </div>

          {/* Lab Number */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">
              Lab Number
            </label>
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <input className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20">
                </input>
              </div>

              <button
                onClick={loadLog}
                className="rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-95"
              >
                ค้นหา
              </button>
            </div>
          </div>

          {/* Response Time */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">
              Response Time
            </label>
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <input className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20">
                </input>
              </div>

              <button
                onClick={loadLog}
                className="rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-95"
              >
                ค้นหา
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl shadow-black/60">
        <table className="min-w-full text-sm text-slate-200">
          <thead className="bg-slate-900/50 text-xs font-bold uppercase tracking-wider text-cyan-500">
            <tr>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-al text-center">
                No.
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                User name
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                EndpointMethod
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Method
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Time Stamp
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Lab Number
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-right text-center">
                Action
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                StatusCode
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Message
              </th>
              <th className="border-b-2 border-slate-600 px-4 py-3 text-left text-center">
                timeMs
              </th>
            </tr>
          </thead>
          <tbody>
            {data
              ? data.map((item, index) => (
                  <tr
                    key={index}
                    className="odd:bg-slate-950 even:bg-slate-900 hover:bg-slate-800"
                  >
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-1 py-3 text-center">
                      {index + 1} {/* No. */}
                    </td>
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3">
                      {item.userI} {/* User ID */}
                    </td>
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3">
                      {item.request?.endpoint} {/* Endpoint */}
                    </td>
                    <td className="max-w-[280px] truncate border-b border-r border-slate-600 px-3 py-3">
                      {item.request?.method} {/* Method */}
                    </td>
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3">
                      {item.timestamp} {/* Time Stamp */}
                    </td>
                    <td className="whitespace-wrap truncate border-b border-r border-slate-600 px-3 py-3">
                      {item.labnumber?.join(", ")} {/* Lab Number */}
                    </td>
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3 font-mono">
                      {item.action} {/* Action */}
                    </td>
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3 text-center">
                      {item.response?.statusCode} {/* StatusCode */}
                    </td>
                    <td className="max-w-[200px] truncate border-b border-r border-slate-600 px-3 py-3">
                      {item.response?.message} {/* Message */}
                    </td>
                    <td className="whitespace-nowrap border-b border-slate-600 px-3 py-3 ">
                      {item.response?.timeMs} {/* timeMs */}
                    </td>
                  </tr>
                ))
              : null}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FormLog;
