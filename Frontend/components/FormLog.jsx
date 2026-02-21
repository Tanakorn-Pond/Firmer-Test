import React, { useState, useEffect } from "react";
import { getLogs, getUsers } from "../function/GetData";
import dayjs from "dayjs";
import * as XLSX from "xlsx";

const FormLog = () => {
  const [data, setData] = useState([]);
  const [allLogs, setAllLogs] = useState([]); // เก็บ Log ทั้งหมดไว้เป็นต้นฉบับ
  const [userList, setUserList] = useState([]);
  const [action, setAction] = useState("all");
  const [userId, setUserId] = useState("all");
  const [time, setTime] = useState("");
  const [scode, setSCode] = useState("");
  const [labn, setSLabn] = useState("");
  const [searchDate, setSearchDate] = useState("");

  const loadLog = async () => {
    try {
      const logs = await getLogs();
      setAllLogs(logs);
      setData(logs);
    } catch (err) {
      console.error("Fetch Logs Error:", err);
    }
  };

  const loadUser = async () => {
    try {
      const users = await getUsers();
      console.log("User fetched:", users.length);
      setUserList(users);
    } catch (err) {
      console.error("Fetch Users Error:", err);
    }
  };

  const handleSearch = () => {
    let filtered = [...allLogs];

    // Action
    if (action !== "all") {
      filtered = filtered.filter((item) => item.action === action);
    }

    // User
    if (userId !== "all") {
      filtered = filtered.filter((item) => {
        const itemUserId = item.userId?._id || item.userId;
        return itemUserId === userId;
      });
    }

    // Status Code
    if (scode.trim() !== "") {
      filtered = filtered.filter((item) =>
        String(item.response?.statusCode).includes(scode.trim()),
      );
    }

    // Lab Number
    if (labn.trim() !== "") {
      const searchKey = labn.trim().toLowerCase();
      filtered = filtered.filter((item) => {
        if (Array.isArray(item.labnumber)) {
          return item.labnumber.some((ln) =>
            String(ln).toLowerCase().includes(searchKey),
          );
        }
        return String(item.labnumber || "")
          .toLowerCase()
          .includes(searchKey);
      });
    }

    // Time
    if (time.trim() !== "") {
      filtered = filtered.filter((item) => {
        const itemTimeMs = item.response?.timeMs || item.timeMs;
        // ตรวจสอบว่าตัวเลขตรงกัน
        return String(itemTimeMs) === time.trim();
      });
    }

    // Time Stamp
    if (searchDate !== "") {
      filtered = filtered.filter((item) =>
        String(item.timestamp).includes(searchDate),
      );
    }

    setData(filtered);
  };

  const handleOnExport = () => {
    try {
      const exportData = (data || []).map((item) => {
        // 1. กระจายข้อมูลออกมาให้เรียกง่าย (Destructuring)
        const {
          userId: u,
          request,
          response,
          timestamp,
          labnumber,
          action,
        } = item;

        // 2. จัดการเรื่องชื่อ (สร้างเงื่อนไขให้เคลียร์)
        const fullName =
          typeof u === "object" && u
            ? `${u.prefix || ""} ${u.firstname || ""} ${u.lastname || ""}`
                .replace(/\s+/g, " ")
                .trim()
            : "-";

        // 3. คืนค่าเป็นก้อน Object ที่อ่านง่าย
        return {
          "User name": fullName || "-",
          Endpoint: request?.endpoint ?? "-",
          Method: request?.method ?? "-",
          Timestamp: timestamp
            ? dayjs(timestamp).format("DD/MM/YYYY HH:mm:ss")
            : "-",
          LabNumber: Array.isArray(labnumber) ? labnumber.join(", ") : "-",
          Action: action ?? "-",
          StatusCode: response?.statusCode ?? "-",
          Message: response?.message ?? "-",
          timeMs: response?.timeMs ?? "-",
        };
      });

      // 4. ส่วนการสร้างไฟล์ Excel (เหมือนเดิมแต่จัดกลุ่มให้สวยงาม)
      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(exportData);

      XLSX.utils.book_append_sheet(wb, ws, "Log Report");
      XLSX.writeFile(wb, `LogReport_${dayjs().format("YYYYMMDD_HHmmss")}.xlsx`);
    } catch (err) {
      console.error("Export error:", err);
      // เพิ่มเติม: ควรมี Alert บอก User เล็กน้อยถ้าเกิด Error
    }
  };

  const handleReset = () => {
    setAction("all");
    setUserId("all");
    setSCode("");
    setSLabn("");
    setTime("");
    setSearchDate("");
    setData(allLogs);
  };

  // *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*
  useEffect(() => {
    const init = async () => {
      await loadUser();
      await loadLog();
    };
    init();
  }, []);
  // *-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-full">
        <header className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-2xl shadow-slate-950/60">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Log Viewer
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Log Dashboard
          </h1>
        </header>

        <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-sm">
          <h1 className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Search Filter
          </h1>
          <div className="grid grid-cols-1 gap-10 mt-10 md:grid-cols-3">
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">
                Action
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
                  onClick={handleSearch}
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
                  <input
                    type="text"
                    placeholder="ระบุวันที่ (เช่น 2024-02-21)"
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  ></input>
                </div>

                <button
                  onClick={handleSearch}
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
                  <select
                    className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  >
                    <option value="all">แสดงทั้งหมด</option>
                    {userList.map((item) => (
                      <option key={item._id} value={item._id}>
                        {`${item.prefix ?? ""} ${item.firstname ?? ""} ${item.lastname ?? ""}`.trim() ||
                          item.username ||
                          "Unknown"}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>

                <button
                  onClick={handleSearch}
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
                  <input
                    type="text"
                    placeholder="เช่น 200, 404"
                    value={scode}
                    onChange={(e) => setSCode(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  ></input>
                </div>

                <button
                  onClick={handleSearch}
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
                  <input
                    type="text"
                    placeholder="ค้นหา Lab Number"
                    value={labn}
                    onChange={(e) => setSLabn(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  ></input>
                </div>

                <button
                  onClick={handleSearch}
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
                  <input
                    type="text"
                    placeholder="0 - 999999"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-10 text-sm text-slate-200 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  ></input>
                </div>

                <button
                  onClick={handleSearch}
                  className="rounded-xl bg-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-95"
                >
                  ค้นหา
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="flex w-[200px] justify-between rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-cyan-500 transition-colors hover:border-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20">
              <p className="text-base">ผลการค้นหา</p>
              <p className="text-base">{data.length}</p>
            </div>

            <button
              onClick={handleReset}
              className="rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition-all hover:bg-red-500 hover:shadow-red-500/40 active:scale-95"
            >
              ล้างค่า (Reset)
            </button>

            <button
              onClick={handleOnExport}
              className="rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/20 transition-all hover:bg-green-500 hover:shadow-green-500/40 active:scale-95"
            >
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl shadow-black/60">
          <table className="min-w-full text-sm text-slate-200">
            <thead className="bg-slate-900/50 text-xs font-bold uppercase tracking-wider text-cyan-500">
              <tr>
                <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-center">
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
                <th className="border-b-2 border-r border-slate-600 px-4 py-3 text-center">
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
                      key={item._id ?? `${item.timestamp}-${index}`}
                      className="odd:bg-slate-950 even:bg-slate-900 hover:bg-slate-800"
                    >
                      <td className="whitespace-nowrap border-b border-r border-slate-600 px-1 py-3 text-center">
                        {index + 1} {/* No. */}
                      </td>
                      <td className="whitespace-nowrap border-b border-r border-slate-600 px-3 py-3">
                        {item.userId?.prefix} {item.userId?.firstname}{" "}
                        {item.userId?.lastname}
                        {!item.userId?.firstname &&
                          !item.userId?._id &&
                          "-"}{" "}
                        {/* User */}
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
                      <td className="whitespace-nowrap truncate border-b border-r border-slate-600 px-3 py-3">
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
    </div>
  );
};

export default FormLog;
