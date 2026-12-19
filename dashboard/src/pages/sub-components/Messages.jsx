import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SpecialLoadingButton from "./SpecialLoadingButton";
import {
  clearAllMessageErrors,
  deleteMessage,
  getAllMessages,
  resetMessagesSlice,
} from "@/store/slices/messagesSlice";
import { toast } from "react-toastify";

const Messages = () => {
  const { messages, loading, error, message } = useSelector(
    (state) => state.messages,
  );

  const dispatch = useDispatch();
  const [messageId, setMessageId] = useState("");

  const handleMessageDelete = (id) => {
    setMessageId(id);
    dispatch(deleteMessage(id));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAllMessageErrors());
    }

    if (message) {
      toast.success(message);
      dispatch(resetMessagesSlice());
      dispatch(getAllMessages());
    }
  }, [dispatch, error, message, loading]);

  return (
    <>
      <div className="min-h-screen sm:gap-4 sm:py-4 sm:pl-20">
        <Tabs defaultValue="messages">
          <TabsContent value="messages">
            <Card>
              <CardHeader className="flex gap-4 sm:justify-between sm:flex-row sm:items-center">
                <CardTitle>Messages</CardTitle>
              </CardHeader>

              <CardContent className="grid sm:grid-cols-2 gap-4">
                {messages && messages.length > 0 ? (
                  messages.map((element) => {
                    return (
                      <Card key={element._id} className="grid gap-3 p-4">
                        <CardDescription className="text-slate-950">
                          <span className="mr-2 font-bold">Sender Name:</span>
                          {element.senderName}
                        </CardDescription>

                        <CardDescription className="text-slate-950">
                          <span className="mr-2 font-bold">Email:</span>
                          <a
                            href={`mailto:${element.senderEmail}`}
                            className="text-blue-600 hover:underline"
                          >
                            {element.senderEmail}
                          </a>
                        </CardDescription>

                        <CardDescription className="text-slate-950">
                          <span className="mr-2 font-bold">Message:</span>
                          {element.message}
                        </CardDescription>

                        <CardFooter className="justify-end">
                          {loading && messageId === element._id ? (
                            <SpecialLoadingButton
                              width="w-32"
                              content="Deleting"
                            />
                          ) : (
                            <Button
                              className="w-32"
                              onClick={() => handleMessageDelete(element._id)}
                            >
                              Delete
                            </Button>
                          )}
                        </CardFooter>
                      </Card>
                    );
                  })
                ) : (
                  <CardHeader>No Messages Found</CardHeader>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default Messages;