import { getDashboardData } from "../lib/api";

export default async function Home() {
  const { user, courses, lessons, assignments, progress, notifications, events } = await getDashboardData();

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandMark">S</div>
          <div>
            <strong>Shiko</strong>
            <span>LMS workspace</span>
          </div>
        </div>
        <nav>
          <a className="active" href="#dashboard">Dashboard</a>
          <a href="#courses">Courses</a>
          <a href="#calendar">Calendar</a>
          <a href="#live">Live Class</a>
          <a href="#assignments">Assignments</a>
          <a href="#profile">Profile</a>
        </nav>
      </aside>

      <section className="content">
        <header className="topbar" id="dashboard">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>Good morning, {user.fullName.split(" ")[0]}</h1>
          </div>
          <div className="profilePill">
            <span>{user.role}</span>
            <strong>{user.fullName}</strong>
          </div>
        </header>

        <section className="metrics">
          <article>
            <span>Active courses</span>
            <strong>{courses.length}</strong>
          </article>
          <article>
            <span>Assignments</span>
            <strong>{assignments.length}</strong>
          </article>
          <article>
            <span>Submitted</span>
            <strong>{progress.submittedAssignments}/{progress.totalAssignments}</strong>
          </article>
          <article>
            <span>Average score</span>
            <strong>{progress.averageScore}%</strong>
          </article>
        </section>

        <section className="grid two">
          <div className="panel" id="courses">
            <div className="sectionTitle">
              <div>
                <p className="eyebrow">Course list</p>
                <h2>Your courses</h2>
              </div>
              <a href="#calendar">View schedule</a>
            </div>
            <div className="courseList">
              {courses.map((course) => (
                <article className="courseItem" key={course.id}>
                  <div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <span>{course.teacherName}</span>
                  </div>
                  <div className="progressRing" aria-label={`${course.progressPercent}% complete`}>
                    {course.progressPercent}%
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="panel accent" id="live">
            <p className="eyebrow">Live class</p>
            <h2>Next online lesson</h2>
            <div className="livePreview">
              <div className="videoBox">LIVE</div>
              <div>
                <h3>{lessons[0]?.title ?? "No lesson scheduled"}</h3>
                <p>{lessons[0] ? formatDate(lessons[0].startsAt) : "Calendar is empty"}</p>
                <button>Join class</button>
              </div>
            </div>
          </div>
        </section>

        <section className="grid two">
          <div className="panel" id="calendar">
            <div className="sectionTitle">
              <div>
                <p className="eyebrow">Calendar</p>
                <h2>Scheduled class days</h2>
              </div>
            </div>
            <div className="timeline">
              {lessons.map((lesson) => (
                <article key={lesson.id}>
                  <time>{formatShortDate(lesson.startsAt)}</time>
                  <div>
                    <strong>{lesson.title}</strong>
                    <span>{lesson.location} · {lesson.durationMinutes} min</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="panel" id="assignments">
            <div className="sectionTitle">
              <div>
                <p className="eyebrow">Assessment</p>
                <h2>Upcoming assignments</h2>
              </div>
            </div>
            <div className="assignmentList">
              {assignments.map((assignment) => (
                <article key={assignment.id}>
                  <div>
                    <strong>{assignment.title}</strong>
                    <span>Due {formatShortDate(assignment.dueDate)}</span>
                  </div>
                  <b>{assignment.maxScore} pts</b>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid two">
          <div className="panel" id="profile">
            <div className="sectionTitle">
              <div>
                <p className="eyebrow">SignalR</p>
                <h2>Live notifications</h2>
              </div>
            </div>
            <div className="assignmentList">
              {notifications.map((notification) => (
                <article key={notification.id}>
                  <div>
                    <strong>{notification.title}</strong>
                    <span>{notification.message}</span>
                  </div>
                  <b>{formatShortDate(notification.createdAt)}</b>
                </article>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="sectionTitle">
              <div>
                <p className="eyebrow">Service Bus</p>
                <h2>Integration events</h2>
              </div>
            </div>
            <div className="eventList">
              {events.length === 0 ? (
                <p className="emptyText">Events appear here after a lesson or submission is created.</p>
              ) : (
                events.map((event) => (
                  <article key={event.id}>
                    <strong>{event.type}</strong>
                    <span>{event.message}</span>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}
