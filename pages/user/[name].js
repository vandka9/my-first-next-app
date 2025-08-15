import { useRouter } from "next/router";
export default () => {
  const router = useRouter();
  const { name } = router.query;

  return <h2>Сайн байна у хооё, {name}!</h2>;
};
