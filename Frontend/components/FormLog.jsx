import React, { useState, useEffect } from "react";
import axios from "axios";

const FormLog = () => {
  const [data, setData] = useState([]);
  const [action, setAction] = useState("all");

  const loadLog = async () => {
    await axios
      .get("http://localhost:3000/api/log")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  

  const findAction = async () => {
    try {
      console.log("action =", action);

      const res = await axios.get(
        "http://localhost:3000/api/log?action=filter",
        {
          params: {
            action: action === "all" ? undefined : action,
          },
        },
      );

      console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLog();
    findAction();
  }, []);

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-2xl shadow-slate-950/60">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Search
        </p>

        <select
          className="mt-2 rounded-lg bg-slate-800 p-2 text-white"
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

        <button
          onClick={findAction}
          className="ml-3 rounded-lg bg-cyan-600 px-4 py-2 text-white hover:bg-cyan-500"
        >
          ค้นหา
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-600 bg-slate-950 shadow-xl shadow-black/60">
        <table className="min-w-full text-sm text-slate-200">
          <thead className="bg-slate-900 text-xs font-semibold uppercase tracking-wide text-slate-200">
            <tr>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-al text-center">
                No.
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Time Stamp
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Method
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Endpoint
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                StatusCode
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Message
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-right text-center">
                timeMs
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                Action
              </th>
              <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-left text-center">
                User ID
              </th>
              <th className="border-b-2 border-slate-600 px-4 py-3 text-left text-center">
                Lab Number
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
                      {index + 1}
                    </td>{" "}
                    {/* No. */}
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3">
                      {item.timestamp}
                    </td>{" "}
                    {/* Time Stamp */}
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3">
                      {item.request?.method}
                    </td>{" "}
                    {/* Method */}
                    <td className="max-w-[280px] truncate border-b border-r border-slate-600 px-3 py-3">
                      {item.request?.endpoint}
                    </td>{" "}
                    {/* Endpoint */}
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3 text-center">
                      {item.response?.statusCode}
                    </td>{" "}
                    {/* StatusCode */}
                    <td className="max-w-[240px] truncate border-b border-r border-slate-600 px-3 py-3">
                      {item.response?.message}
                    </td>{" "}
                    {/* Message */}
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3 text-right font-mono">
                      {item.response?.timeMs}
                    </td>
                    {/* timeMs */}
                    <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3">
                      {item.action}
                    </td>{" "}
                    {/* Action */}
                    <td className="max-w-[200px] truncate border-b border-r border-slate-600 px-3 py-3">
                      {item.userI}
                    </td>{" "}
                    {/* User ID */}
                    <td className="whitespace-nowrap border-b border-slate-600 px-3 py-3">
                      {item.labnumber}
                    </td>{" "}
                    {/* Lab Number */}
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
