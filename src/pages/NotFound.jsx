import { PageHero, Btn } from '../components/Ui.jsx';

export default function NotFound() {
  return (
    <PageHero crumbs={[['404']]} eyebrow="404" title="Page not found" kind="facility" n={1}
      text="The page you are looking for does not exist or has moved.">
      <div className="hero-actions"><Btn to="/">Back to home</Btn></div>
    </PageHero>
  );
}
