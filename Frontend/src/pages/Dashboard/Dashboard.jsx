import { useState, useEffect } from "react";
import { BookOpen, ChevronRight, FileText, Send, Star, X } from "react-feather";

import AppLayout from "../../layout/AppLayout";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";

function Dashboard() {
  // profile related states
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profileError, setProfileError] = useState(null);

  // we need to have the real subjects fetched from the backend rather than the hardcoded subjects

  const [curriculum, setCurriculum] = useState(null);
  const [loadingCurriculum, setLoadingCurriculum] = useState(true);
  const [curriculumError, setCurriculumError] = useState("");

  // till here curriculum related states are there from now it is genrally state used in this overall fucntion
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  // the above three states are used for the sidebar and the selected subject and the collapse of the sidebar and the mobile sidebar open or not.

  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [messages, setMessages] = useState([]);
  // the above three states are used for the ai overlay and the input and the messages that are sent to the ai and the response from the ai.
  
  const [importantQuestions] = useState([]);
  // question papers related states 
  const [papersByType, setPapersByType] = useState({
    minor1: [],
    minor2: [],
    major: [],
  });
  // question papers loading and error states
  const [loadingPapers, setLoadingPapers] = useState(false);
  const [papersError, setPapersError] = useState("");

  // this is the profile of the user which contain the details of the user and it is stored in the profile state using the setprofile.
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/profile/get", {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch profile");
        }
        setProfile(data.profile);
      } catch (error) {
        console.error("Dashboard fetch profile error:", error);
        setProfileError(error.message);
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchProfile();
  }, []);

  // fetching of the all the subjects name , subject code and the syllabus for the user based on the the profile . using the login token only and store it in the curriculum state using setcurriculum .
  useEffect(() => {
    const fetchCurriculum = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/curriculum/my/subjects",
          {
            method: "GET",
            credentials: "include",
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch curriculum");
        }

        setCurriculum(data);
      } catch (error) {
        console.error("Dashboard curriculum error:", error);
        setCurriculumError(error.message);
      } finally {
        setLoadingCurriculum(false);
      }
    };

    fetchCurriculum();
  }, []);
  // this is for getting all the subjects from the curriculum state and if there is no subjects then it will return the empty array .

  const subjects = curriculum?.subjects ?? [];
  
  // this is for fetching the require details of the question papers based on the selected subject  and storing it in the paperBytype state using the setpaperbytype and there is map as well look for it carefully .


  useEffect(() => {
    if (!selectedSubject || !profile?.semester) return;
    const fetchPapers = async () => {
      setLoadingPapers(true);
      setPapersError("");
      try {
        const examTypes = ["minor1", "minor2", "major"];
        const results = await Promise.all(
          examTypes.map(async (examType) => {
            const params = new URLSearchParams({
              subjectCode: selectedSubject.code,
              semester: profile.semester,
              examType,
            });
            const response = await fetch(
              `http://localhost:5000/api/question-papers/get/paper?${params}`,
              {
                method: "GET",
                credentials: "include",
              },
            );

            const data = await response.json();
            if (!response.ok || !data.success) {
              throw new Error(
                data.message || `Failed to fetch ${examType} papers`,
              );
            }
            return [examType, data.questionPapers ?? []];
          }),
        );
        setPapersByType(Object.fromEntries(results));
      } catch (error) {
        console.error("Question papers fetch error:", error);
        setPapersError(error.message);
      } finally {
        setLoadingPapers(false);
      }
    };
    fetchPapers();
  }, [selectedSubject?.code, profile?.semester]);

  // this useEffect selects the first subject once the data loads, and keeps the current selection if it still exists in the new data
  useEffect(() => {
    if (subjects.length > 0) {
      setSelectedSubject((currentSubject) => {
        const matchingSubject = subjects.find(
          (subject) => subject.code === currentSubject?.code,
        );

        return matchingSubject ?? subjects[0];
      });
    } else {
      setSelectedSubject(null);
    }
  }, [curriculum]);

  const openAi = (topic = "") => {
    setAiInput(topic);
    setIsAiOpen(true);
  };

  const sendMessage = () => {
    const message = aiInput.trim();

    if (!message) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        role: "user",
        content: message,
      },
    ]);

    setAiInput("");
  };

  // this is later used in making the previous question paper section more dynamic and user friendly by showing the paper type in a more readable format
  const getPaperTypeLabel = (type) => {
    if (type === "minor1") return "Minor 1";
    if (type === "minor2") return "Minor 2";
    return "Major";
  };

  return (
    // AppLayout is a component that provides the overall layout for the dashboard page, including the navbar and sidebar. It takes in props to customize its behavior, such as whether it has a sidebar and what to do when the menu button is clicked.
    <AppLayout
      variant="dashboard"
      hasSidebar={true}
      onMenuClick={() => setIsMobileSidebarOpen(true)}
    >
      <DashboardSidebar
        subjects={subjects}
        selectedSubject={selectedSubject}
        onSubjectChange={setSelectedSubject}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />
      {/* this is the main part after the sidebar */}
      <main
        className={`
                    min-h-[calc(100vh-4rem)]
                    transition-[margin]
                    duration-300
                    ${isSidebarCollapsed ? "lg:ml-24" : "lg:ml-64"}
                `}
      >
        {loadingCurriculum ? (
          <p className="px-4 py-10 text-sm text-slate-500 sm:px-6 lg:px-8 flex justify-center items-center ">
            Loading subjects...
          </p>
        ) : curriculumError ? (
          <p className="px-4 py-10 text-sm text-red-600 sm:px-6 lg:px-8 flex justify-center items-center ">
            {curriculumError}
          </p>
        ) : !selectedSubject ? (
          <p className="px-4 py-10 text-sm text-slate-500 sm:px-6 lg:px-8 flex justify-center items-center ">
            No subjects are available for this semester yet.
          </p>
        ) : (
          <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Subject Header  it contain the selected subject code and the name as header */}
            <section>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                {selectedSubject.code}
              </p>

              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {selectedSubject.name}
              </h1>
            </section>

            {/* Syllabus section contain the syllabus heading and the description from the backend */}
            <section className="mt-10">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Syllabus
              </h2>

              <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-600 dark:text-slate-300">
                {selectedSubject.syllabus || "Syllabus not available message from the frontend side"}
              </p>
            </section>

            {/* AI Study Assistant this section deal with  the taking input initally and opening the ai overlay from the right side accordingly */}
            <section className="mt-10">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  AI Study Assistant
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  What would you like to learn?
                </p>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(event) => setAiInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        sendMessage();
                        setIsAiOpen(true);
                      }
                    }}
                    placeholder="Ask about a topic..."
                    className="h-10 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-900"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      if (aiInput.trim()) {
                        sendMessage();
                      }

                      setIsAiOpen(true);
                    }}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Send size={15} strokeWidth={1.8} />
                    Ask AI
                  </button>
                </div>

                {/* the syllabus part is not like the topic it is a string which basiclaly contian the whole syllabus so this suggestion based on the topic wont work there we will work upon this later  */}

                {/* <div className="mt-5">
                  <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Suggested topics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(selectedSubject.syllabus ?? []).map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => openAi(topic)}
                        className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-400"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div> */}
              </div>
            </section>

            {/* Previous Question Papers */}
            <section className="mt-10">
              {/* heading and the tittle of the previous question papers section  */}
              <div>
                {/* heading  */}
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Previous Question Papers
                </h2>
                {/* tittle */}
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Access previous examination papers by exam type.
                </p>
              </div>

              <div className="mt-5 space-y-6">
                {Object.entries(papersByType).map(([type, typePapers]) => (
                  <div key={type}>
                    {/* heading for each paper type saperately */}
                    <div className="mb-3 flex items-center justify-between">
                      {/* paper type heading */}
                      <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {getPaperTypeLabel(type)}
                      </h3>

                      {/* this is view all button at the papers  */}
                      <button
                        type="button"
                        className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
                      >
                        View all
                        <ChevronRight size={14} />
                      </button>
                    </div>
                    {/* here this map is for the individual paper cards within each paper type  */}
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {typePapers.map((paper) => (
                        // button for each paper card which is clickable and it will take the user to the paper details page 
                        <button
                          key={paper._id}
                          type="button"
                          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-left transition hover:border-blue-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                        >
                          {/* content of each paper card  */}
                          <div className="flex min-w-0 items-start gap-3">
                            {/* paper icon */}
                            <FileText
                              size={17}
                              strokeWidth={1.8}
                              className="mt-0.5 shrink-0 text-slate-400"
                            />

                            <div className="min-w-0">
                              {/* exam year of the paper */}
                              <p className="text-sm font-medium text-slate-900 dark:text-white">
                                {paper.examYear}
                              </p>
                              {/* teacher name for the paper */}
                              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                {paper.paperSetters?.length
                                  ? paper.paperSetters.join(", ")
                                  : "Setter not specified"}
                              </p>
                            </div>
                          </div>

                          <ChevronRight
                            size={15}
                            className="ml-2 shrink-0 text-slate-400"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* explore all papers button */}
              <button
                type="button"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
              >
                Explore All Papers
                <ChevronRight size={16} />
              </button>
            </section>

            {/* Important Questions */}
            <section className="mt-10 pb-10">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Important Questions
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Questions you mark as important while studying.
                </p>
              </div>

              {importantQuestions.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-slate-300 px-5 py-8 text-center dark:border-slate-700">
                  <Star
                    size={20}
                    strokeWidth={1.8}
                    className="mx-auto text-slate-400"
                  />

                  <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                    No important questions yet
                  </p>

                  <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500 dark:text-slate-400">
                    Mark questions as important while reviewing previous papers
                    and they will appear here.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {importantQuestions.map((question) => (
                    <div
                      key={question.id}
                      className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                    >
                      {question.text}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* AI Overlay this part is not beign review by me it need to be review in detail later */}
      {isAiOpen && selectedSubject && (
        <>
          {/* Backdrop */}
          <button
            type="button"
            onClick={() => setIsAiOpen(false)}
            className="fixed inset-0 top-16 z-60 bg-black/30"
            aria-label="Close AI assistant"
          />

          {/* AI Panel */}
          <aside
            className="
        fixed
        right-2
        top-18
        z-70

        flex
        h-[calc(100dvh-5rem)]
        w-[min(260px,52vw)]
        max-w-90
        flex-col

        overflow-hidden
        rounded-xl
        border
        border-slate-200
        bg-white
        shadow-2xl

        dark:border-slate-800
        dark:bg-slate-950

        sm:right-4
        sm:top-18
        sm:h-[calc(100dvh-5.5rem)]
        sm:w-95
        sm:max-w-95

        lg:right-6
        lg:top-18
        lg:h-[calc(100dvh-5.5rem)]
        lg:w-105
        lg:max-w-105
      "
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  AI Study Assistant
                </h2>

                <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                  {selectedSubject.name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsAiOpen(false)}
                className="
            ml-3
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-lg
            text-slate-500
            transition
            hover:bg-slate-100
            dark:text-slate-400
            dark:hover:bg-slate-800
          "
                aria-label="Close AI assistant"
              >
                <X size={17} />
              </button>
            </div>

            {/* Messages */}
            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-4 sm:py-5">
              {messages.length === 0 ? (
                <div className="flex h-full items-center justify-center px-3 text-center">
                  <div className="max-w-65">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Start learning
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      Ask anything about the syllabus of {selectedSubject.name}.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`
                  max-w-[88%]
                  rounded-lg
                  px-3.5
                  py-2.5
                  text-sm
                  leading-5
                  wrap-break-word

                  ${
                    message.role === "user"
                      ? "ml-auto bg-blue-600 text-white"
                      : "mr-auto bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }
                `}
                    >
                      {message.content}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="shrink-0 border-t border-slate-200 p-3 dark:border-slate-800 sm:p-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(event) => setAiInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      sendMessage();
                    }
                  }}
                  placeholder="Ask about this subject..."
                  className="
              h-10
              min-w-0
              flex-1
              rounded-lg
              border
              border-slate-200
              bg-slate-50
              px-3
              text-sm
              text-slate-900
              outline-none
              transition

              placeholder:text-slate-400

              focus:border-blue-500
              focus:bg-white

              dark:border-slate-700
              dark:bg-slate-900
              dark:text-slate-100
              dark:placeholder:text-slate-500
              dark:focus:border-blue-500
            "
                />

                <button
                  type="button"
                  onClick={sendMessage}
                  className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-lg
              bg-blue-600
              text-white
              transition
              hover:bg-blue-700
            "
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </aside>
        </>
      )}
    </AppLayout>
  );
}

export default Dashboard;
