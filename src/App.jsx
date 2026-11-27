import useScrollbar from "@/hooks/useScrollbar";
import Header from "@/componenets/Header/Header.jsx";
import AnnouncementBar from "@/componenets/AnnouncementBar";
import Footer from "@/componenets/Footer";
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router";
import ModalWrapper from "./componenets/ui/ModalWrapper";
import Modal from "./componenets/ui/Modal";
import SidebarWrapper from "./componenets/Sidebar/SidebarWrapper";
import Sidebar from "./componenets/Sidebar/Sidebar";

function updateAnnouncementCollapse(
  scrollTop,
  announcement,
  wrapper,
  compensation,
) {
  const announcementHeight = announcement.getBoundingClientRect().height;
  const collapsedHeight = Math.min(Math.max(0, scrollTop), announcementHeight);

  wrapper.style.height = `${announcementHeight - collapsedHeight}px`;
  announcement.style.transform = `translateY(-${collapsedHeight}px)`;
  compensation.style.height = `${collapsedHeight}px`;
}

function App() {
  const scrollbarProps = useScrollbar();
  const isDark = useSelector((state) => state.theme.isDark);
  const location = useLocation();
  const announcementWrapperRef = useRef(null);
  const announcementRef = useRef(null);
  const scrollCompensationRef = useRef(null);
  const isModalOpen = useSelector((state) => state.modal.isOpened);
  const isSidebarOpen = useSelector((state) => state.sidebar.isSidebarOpen);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.querySelector('meta[name="theme-color"]').content = isDark
      ? "#000000"
      : "#ffffff";
  }, [isDark]);

  useEffect(() => {
    const announcement = announcementRef.current;
    const wrapper = announcementWrapperRef.current;
    const compensation = scrollCompensationRef.current;
    const scrollContainer = scrollbarProps.ref.current;
    if (!announcement || !wrapper || !compensation || !scrollContainer) return;

    scrollContainer.scrollTo({ top: 0, behavior: "instant" });
    updateAnnouncementCollapse(0, announcement, wrapper, compensation);

    if (location.hash === "#contact") {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [location.pathname, location.search, location.hash, scrollbarProps.ref]);

  function handleMainScroll(event) {
    const announcement = announcementRef.current;
    const wrapper = announcementWrapperRef.current;
    const compensation = scrollCompensationRef.current;
    if (!announcement || !wrapper || !compensation) return;

    updateAnnouncementCollapse(
      event.currentTarget.scrollTop,
      announcement,
      wrapper,
      compensation,
    );
  }

  return (
    <div className="flex h-dvh min-w-0 flex-col">
      <SidebarWrapper isOpen={isSidebarOpen}>
        <Sidebar isOpen={isSidebarOpen} />
      </SidebarWrapper>
      <ModalWrapper isOpen={isModalOpen}>
        <Modal isOpen={isModalOpen} />
      </ModalWrapper>
      <div ref={announcementWrapperRef} className="shrink-0 overflow-hidden">
        <div ref={announcementRef} className="shrink-0">
          <AnnouncementBar />
        </div>
      </div>
      <Header {...scrollbarProps} />
      <main
        className="scrollbar [overflow-anchor:none] min-h-0 min-w-0 flex-1 overflow-y-auto"
        {...scrollbarProps}
        onScroll={handleMainScroll}
      >
        <div
          ref={scrollCompensationRef}
          aria-hidden="true"
          className="shrink-0"
        />
        <Outlet />
        <Footer scrollbarProps={scrollbarProps} />
      </main>
    </div>
  );
}

export default App;
