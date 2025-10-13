import { useRoute } from "wouter";
import { ContactDetailsPage } from "@/components/ContactDetailsPage";
import { businessCards, getContactInfo } from "@/data/cards";
import NotFound from "./not-found";

export default function ContactDetail() {
  const [match, params] = useRoute("/:person/:cardId");

  if (!match || !params?.person || !params?.cardId) {
    return <NotFound />;
  }

  const card = businessCards.find(
    c => c.person === params.person && c.id === params.cardId
  );

  if (!card) {
    return <NotFound />;
  }

  const contactInfo = getContactInfo(params.person);

  if (!contactInfo) {
    return <NotFound />;
  }

  return <ContactDetailsPage card={card} contact={contactInfo} />;
}
