import { useParams } from "react-router-dom";

const Row = ({ from, to }: { from: number; to: number }) => (
    <div>Ok {from} to {to}</div>
);

const EncodingsPage = () => {
    const { encodingName } = useParams<{ encodingName: string }>();

    return (
        <div>
            {encodingName}
            <Row from={1} to={10} />
        </div>
    );
};

export default EncodingsPage;
