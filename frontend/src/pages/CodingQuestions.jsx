// src/pages/CodingQuestions.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { Loader2 } from "lucide-react";
import Editor from "@monaco-editor/react";
import BackButton from "../components/BackButton";
import Breadcrumb from "../components/Breadcrumb";

export default function CodingQuestions() {
  const { id } = useParams(); // subtopicId
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [subtopic, setSubtopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [activeQuestion, setActiveQuestion] = useState(null);

  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState("");
  const [stdin, setStdin] = useState("");

  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState(null);

  // ------------------------------------
  // Load subtopic + questions
  // ------------------------------------
  useEffect(() => {
    async function load() {
      try {
        const q = await api.get(`/coding/subtopic/${id}`);
        const st = await api.get(`/subtopics/${id}`);

        setQuestions(q.data);
        setSubtopic(st.data);

        if (q.data.length > 0) {
          setActiveQuestion(q.data[0]);
        }
      } catch (err) {
        console.error("Failed loading coding questions", err);
      }
    }
    load();
  }, [id]);

  // ------------------------------------
  // Starter template
  // ------------------------------------
  useEffect(() => {
    if (language === "python") {
      setCode(`# Python Starter\nprint("Hello from Python")`);
    } else {
      setCode(
        `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello from Java");\n  }\n}`
      );
    }
  }, [language]);

  // ------------------------------------
  // Run code
  // ------------------------------------
  async function runCode() {
    if (!activeQuestion) return;

    setRunning(true);
    setOutput(null);

    try {
      const body = {
        language,
        source: code,
        stdin,
        userId: user.id,
        questionId: activeQuestion.id,
      };

      const res = await api.post("/code/submit", body);
      setOutput(res.data);

      await api.post("/submissions", {
        userId: user.id,
        codingQuestionId: activeQuestion.id,
        code,
        status: res.data.status || "success",
      });
    } catch (err) {
      setOutput({
        stdout: "",
        stderr: err.message,
        status: "error",
      });
    }

    setRunning(false);
  }

  if (!subtopic) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-300">
        <Loader2 className="animate-spin w-8 h-8 text-indigo-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white pb-20">

      <div className="max-w-6xl mx-auto p-6">

        <BackButton />

        <Breadcrumb
          items={[
            { label: "Domains", to: "/domains" },
            { label: "Module", to: `/modules/${subtopic.module?.id}/lessons` },
            { label: subtopic.title },
            { label: "Coding Practice" },
          ]}
        />

        <h1 className="text-3xl font-bold text-indigo-400 mb-6">
          {subtopic.title} — Coding Practice
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Left — list of questions */}
          <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 h-fit">
            <h2 className="text-lg font-semibold mb-3">Select a Problem</h2>
            <div className="flex flex-col gap-2">
              {questions.map((q) => (
                <button
                  key={q.id}
                  onClick={() => setActiveQuestion(q)}
                  className={`text-left px-4 py-2 rounded-md transition ${
                    activeQuestion?.id === q.id
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-800 hover:bg-gray-700"
                  }`}
                >
                  {q.title}
                </button>
              ))}
            </div>
          </div>

          {/* Right — question + editor */}
          <div className="md:col-span-2 bg-gray-900 p-6 rounded-xl border border-gray-800">

            <h2 className="text-2xl font-bold text-indigo-400">
              {activeQuestion.title}
            </h2>

            <p className="text-gray-300 whitespace-pre-line mt-3">
              {activeQuestion.description}
            </p>

            <p className="text-sm text-indigo-300 mt-2">
              Difficulty: {activeQuestion.difficulty?.toUpperCase()}
            </p>

            {/* Language Selector + Run Button */}
            <div className="mt-5 flex items-center gap-4">
              <select
                className="bg-gray-800 border border-gray-700 px-3 py-2 rounded"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="python">Python 3</option>
                <option value="java">Java 17</option>
              </select>

              <button
                onClick={runCode}
                disabled={running}
                className="ml-auto bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-md"
              >
                {running ? "Running..." : "Run Code"}
              </button>
            </div>

            {/* Editor */}
            <div className="mt-4">
              <Editor
                height="40vh"
                language={language === "python" ? "python" : "java"}
                value={code}
                theme="vs-dark"
                onChange={(v) => setCode(v)}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                }}
              />
            </div>

            {/* stdin */}
            <div className="mt-4">
              <label className="block text-sm mb-1">stdin (optional)</label>
              <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                className="w-full h-20 bg-gray-800 border border-gray-700 p-3 rounded-md text-sm"
              />
            </div>

            {/* Output */}
            <div className="mt-4">
              <label className="block text-sm mb-1">Output</label>

              <div className="bg-black text-sm p-4 h-48 rounded overflow-auto border border-gray-800 whitespace-pre-wrap">
                {output && (
                  <>
                    <div className="text-green-400">{output.stdout}</div>
                    <div className="text-red-400">{output.stderr}</div>
                    <div className="text-yellow-300 mt-2">
                      Status: {output.status}
                    </div>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
