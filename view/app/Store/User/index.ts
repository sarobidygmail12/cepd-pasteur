"use client";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../index";
import { UserSlice } from "./slice";
import { callApi } from "@/app/Utils/api";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";

const useUser = () => {
  
  const state: any = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const { push } = useRouter();

  const setInfo = (params: any) => {
    dispatch(UserSlice.actions.setInfo(params));
  };

  const setLoading = (params: boolean) => {
    dispatch(UserSlice.actions.setLoading(params));
  };

  const VerifyIfConnected = () => {
    const info = JSON.parse(sessionStorage.getItem("user")) || {};
    setInfo(info);
  };

  const setCount = (params: number) => {
    dispatch(UserSlice.actions.setCount(params));
  };

  const toggleOpenDialog = () => {
    dispatch(UserSlice.actions.setOpenDialog(!state.openDialog));
  };

  const setLoadingUpdate = (params: boolean) => {
    dispatch(UserSlice.actions.setLoadingUpdate(params));
  };

  const setList = (params: any) => {
    dispatch(UserSlice.actions.setList(params));
  };

  const handleChange = (e: any) => {
    setInfo({
      ...state.info,
      [e.target.name]: e.target.value,
    });
  };

  const onLogin = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);
    try {
      const { data } = await callApi("user/login", "POST", { ...state.info });
      setInfo({
        ...state.info,
        ...data,
      });

      if(!data){
        return
      }

      sessionStorage.setItem("user", JSON.stringify(data));
      push("/mon-compte");
    } catch (err: any) {

      if(err ==="user block"){
        toast({
          title: 'Erreur',
          description: 'Votre compte n\'est pas encore activé, veuillez contacter le support.',
          variant: "destructive",
        })
        return
      }
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la connexion',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoading(false);
    }
  };
  const onRegister = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    if (+state.info.codeInput !== +state.info.code) {
      setInfo({
        ...state.info,
        error: `le code est incorrect.`,
      });
      return;
    }
    setLoading(true);
    try {
      const { data } = await callApi("user/register", "POST", {
        ...state.info,
        password: state.info.password1,
      });
      setInfo(data);
      push("/mon-compte");
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la connexion',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const onComfirm = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);
    setInfo({ ...state.info, error: false });
    if (state.info.password1.trim() !== state.info.password2.trim()) {
      setInfo({
        ...state.info,
        error: `Les 2 mots de passe ne sont pas identiques. `,
      });
      return;
    }
    try {
      const { data } = await callApi("user/comfirm", "POST", {
        email: state.info.email,
        lastName: state.info.lastName,
      });
      handleChange({
        target: {
          name: "code",
          value: data.code,
        },
      });
    } catch (err: any) {
      setInfo({
        ...state.info,
      });
      toast({
        title: 'Erreur',
        description: `Cette adresse mail "${state.info.email}" est déjà utilisée, veuillez utiliser une autre. `,
        variant: "destructive",
      })
    } finally {
      setLoading(false);
    }
  };

  const onSendMailResetPassowrd = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);

    try {
      const { data } = await callApi("user/sendMailResetPassowrd", "POST", {
        email: state.info.email,
      });

      setInfo(data);
      toast({
        title: "Succès",
        description: "Un email a été envoyé avec succès",
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: `Cette adresse mail "${state.info.email}" n'est inscrit chez nous. `,
        variant: "destructive",
      })
    } finally {
      setLoading(false);
    }
  };

  const onResetPassowrd = (token: string) => async (e: any) => {
    e.preventDefault();
    e.stopPropagation();

    if (state.info.password1.trim() !== state.info.password2.trim()) {
      setInfo({
        ...state.info,
        error: `Les 2 mots de passe ne sont pas identiques. `,
      });
      return;
    }
    setLoading(true);
    try {
      const { data } = await callApi("user/resetPassword", "PATCH", {
        token: token,
        password: state.info.password1.trim(),
      });
      setInfo(data);
      toast({
        title: "Succès",
        description: "Le mot de passe a été réinitialisé avec succès",
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la réinitialisation du mot de passe',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getConnected = () => {};

  const onUpdate = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();

    if (state.info.password1 && state.info.password2) {
      if (state.info.password1.trim() !== state.info.password2.trim()) {
        setInfo({
          ...state.info,
          error: `Les 2 mots de passe ne sont pas identiques. `,
        });
        return;
      }
    }

    setLoading(true);
    try {
      const { data } = await callApi(
        `user/udpdate/${state.info._id}`,
        "PATCH",
        {
          ...state.info,
          password: state.info.password1,
        }
      );
      toast({
        title: "Succès",
        description: "L'utilisateur a été modifié avec succès",
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la modification de l\'utilisateur',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getList = async (filter, page) => {
    setLoading(true);
    try {
      const { data } = await callApi(
        `user?filter=${filter}&page=${page}`,
        "GET",
        {}
      );
      setList(data);
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la récupération des utilisateurs',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getTotalUser = async (filter, page) => {
    try {
      const { data } = await callApi(`user/count`, "GET", {});
      setCount(data.count);
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la récupération des utilisateurs',
        variant: "destructive",
      })  
      throw err;
    }
  };

  const createNew = () => {
    setInfo({ type: "create" });
    toggleOpenDialog();
  };

  const onSelect = (params: any) => (e: any) => {
    setInfo({ ...params, type: "update" });
    toggleOpenDialog();
  };

  const onDelete = (id: string) => async (e: any) => {
    setLoadingUpdate(true);
    try {
      const { data } = await callApi(`user/${id}`, "DELETE", {});
      setList(state.list.filter((x: any) => x._id !== id));
      toggleOpenDialog();
      toast({
        title: "Succès",
        description: "L'utilisateur a été supprimé avec succès",
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la suppression de l\'utilisateur',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoadingUpdate(false);
    }
  };

  const onBlock = (id: string) => async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setLoadingUpdate(true);
    try {
      const { data } = await callApi(`user/block-user/${id}`, "GET", {});
      const list = [...state.list];
      const index = list.findIndex((e: any) => e._id === id);
      list[index] = data;
      setList(list);
      toggleOpenDialog();
      toast({
        title: "Succès",
        description: "L'utilisateur a été bloqué avec succès",
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la modification de l\'utilisateur',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoadingUpdate(false);
    }
  };

  const onCreate = async (info:any) => {
    setLoadingUpdate(true);
    try {
      const { data } = await callApi("user/admin-create", "POST", {
        ...info,
        password: "1234@",
      });
      setList([...state.list, { ...data }]);
      toggleOpenDialog();
      toast({
        title: "Succès",
        description: "L'utilisateur a été créé avec succès",
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la création de l\'utilisateur',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoadingUpdate(false);
    }
  };

  const onPatch = async (info:any) => {
    setLoadingUpdate(true);
    console.log("info", info);
    try {
      const { data } = await callApi(
        `user/admin-udpdate/${info._id}`,
        "PATCH",
        {
          ...info,
        }
      );
      const list = [...state.list];
      const index = list.findIndex((e: any) => e._id === info._id);
      list[index] = data;
      setList(list);
      toggleOpenDialog();
      toast({
        title: "Succès",
        description: "L'utilisateur a été modifié avec succès",
      })
    } catch (err: any) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la modification de l\'utilisateur',
        variant: "destructive",
      })
      throw err;
    } finally {
      setLoadingUpdate(false);
    }
  };

  const onSubmit = (info: any) => {
    if (info.type === "create") {
      onCreate(info);
      return;
    }
    onPatch(info);
  };

  return {
    onSubmit,
    createNew,
    onSelect,
    setInfo,
    onLogin,
    onUpdate,
    onComfirm,
    onRegister,
    getConnected,
    handleChange,
    onResetPassowrd,
    onSendMailResetPassowrd,
    getList,
    onBlock,
    getTotalUser,
    onDelete,
    toggleOpenDialog,
    VerifyIfConnected,
    ...state,
  };
};

export default useUser;
