import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimitedUI";
import NoteCard from "../components/NoteCard";
import toast from "react-hot-toast";
import instance from "../lib/axios";
import NotesNotFound from "../components/NotesNotFound";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log("before using useEffect");
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await instance.get("/notes");
        console.log(res.data);
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.error("Error fetch notes", error);
        if (error.response.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("failed to load notes");
        }
      }
      setLoading(false)
    };
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-7xl mx-auto mt-6">
        {loading && (
          <div className="text-center text-primary py-10">Loading notes...</div>
        )}
        {notes.length === 0 && !isRateLimited &&  <NotesNotFound />}

        {notes.length > 0 && !isRateLimited && (
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notes.map((note) => (
                    <NoteCard key={note._id} note={note} setNotes={setNotes} />
                ))}

            </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
