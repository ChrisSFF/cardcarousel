import { useRoute } from "wouter";
import { ContactDetailsPage } from "@/components/ContactDetailsPage";
import { businessCards, contactInfo } from "@/data/cards";
import NotFound from "./not-found";

export default function ContactDetail() {
  const [match, params] = useRoute("/:cardId");

  if (!match || !params?.cardId) {
    return <NotFound />;
  }

  const card = businessCards.find(c => c.id === params.cardId);

  if (!card) {
    return <NotFound />;
  }

  return <ContactDetailsPage card={card} contact={contactInfo} />;
}
