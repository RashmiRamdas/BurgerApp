import React from "react";
import { IoEyeOutline } from "react-icons/io5";
import { useNavigate } from "react-router";

const orders = [
  {
    orderId: 1,
    status: "Delivered",
    itemQty: 3,
    amount: 445.0,
    paymentMethod: "COD",
  },
  {
    orderId: 2,
    status: "Processing",
    itemQty: 3,
    amount: 445.0,
    paymentMethod: "COD",
  },
];

const Orders: React.FC = () => {
  const navigate = useNavigate();
  const handleViewDetails = () => {
    navigate("/order-details");
  };

  return (
    <div className="orders-page">
      <h2 className="orders-page__heading">ORDERS</h2>
      <table className="orders-page__table">
        <thead className="orders-page__table-head">
          <tr>
            <th className="orders-page__table__col-optional">Order Id</th>
            <th>Status</th>
            <th className="orders-page__table__col-optional">Item Qty</th>
            <th>Amount</th>
            <th>Payment Method</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="orders-page__table-body">
          {orders.map((order) => {
            return (
              <tr key={order.orderId}>
                <td className="orders-page__table__col-optional">
                  {order.orderId}
                </td>
                <td>{order.status}</td>
                <td className="orders-page__table__col-optional">
                  {order.itemQty}
                </td>
                <td>{order.amount}</td>
                <td>{order.paymentMethod}</td>
                <td>
                  <button
                    className="orders-page-view"
                    onClick={handleViewDetails}
                  >
                    <IoEyeOutline size={25} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
